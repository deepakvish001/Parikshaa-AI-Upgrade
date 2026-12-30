import java.io.*;
import java.util.*;

interface Log {
    void append(List<String> record);

    List<List<String>> records();
}

interface Companies {
    String call(String wedding, String step, String op);
}

class Runner {
    private record Job(List<String> steps, List<String> booked) {}

    private final Log log;
    private final Companies companies;

    Runner(Log log, Companies companies) {
        this.log = log;
        this.companies = companies;
    }

    private String ask(String wedding, String step, String op) {
        String answer = "busy";
        while (answer.equals("busy")) answer = companies.call(wedding, step, op);
        return answer;
    }

    void start(String wedding, List<String> steps) {
        List<String> plan = new ArrayList<>(List.of("plan", wedding));
        plan.addAll(steps);
        log.append(plan);
        goOn(wedding, new Job(steps, new ArrayList<>()));
    }

    /** Do what is left of a wedding whose steps in booked have a record. */
    private void goOn(String wedding, Job job) {
        List<String> booked = job.booked();
        for (String step : job.steps().subList(booked.size(), job.steps().size())) {
            if (ask(wedding, step, "do").equals("no")) {
                for (int i = booked.size() - 1; i >= 0; i--) ask(wedding, booked.get(i), "undo");
                break;
            }
            log.append(List.of("booked", wedding, step));
            booked.add(step);
        }
        log.append(List.of("end", wedding));
    }

    void resume() {
        Map<String, Job> unfinished = new LinkedHashMap<>();
        for (List<String> record : log.records()) {
            String wedding = record.get(1);
            switch (record.get(0)) {
                case "plan" -> unfinished.put(wedding, new Job(record.subList(2, record.size()), new ArrayList<>()));
                case "booked" -> unfinished.get(wedding).booked().add(record.get(2));
                default -> unfinished.remove(wedding);
            }
        }
        unfinished.forEach(this::goOn);
    }
}

// ---- The program around your class. ----
class Crash extends Error {}

/** The log, the other companies, and the crash that is planned. */
class World implements Log, Companies {
    record Step(String answer, int busy) {}

    final Map<String, Step> steps = new HashMap<>();
    List<String> tookPlace = new ArrayList<>();
    int left = 0;
    private final List<List<String>> saved = new ArrayList<>();
    private final Map<String, Integer> asked = new HashMap<>();
    private final Set<String> held = new HashSet<>();

    private void action() {
        if (--left == 0) throw new Crash();
    }

    @Override
    public void append(List<String> record) {
        saved.add(List.copyOf(record));
        action();
    }

    @Override
    public List<List<String>> records() {
        return List.copyOf(saved);
    }

    @Override
    public String call(String wedding, String step, String op) {
        String me = wedding + " " + step;
        String answer = op.equals("undo") ? "ok" : steps.get(me).answer();
        if (asked.merge(me + " " + op, 1, Integer::sum) <= steps.get(me).busy()) answer = "busy";
        if (answer.equals("ok") && (op.equals("do") ? held.add(me) : held.remove(me))) tookPlace.add(op + ":" + step);
        action();
        return answer;
    }
}

public class Main {
    private static final World world = new World();

    private static Runner server() {
        Runner runner = new Runner(world, world);
        runner.resume();
        return runner;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        StringBuilder out = new StringBuilder();
        Runner runner = server();
        for (int q = Integer.parseInt(in.readLine().trim()); q > 0; q--) {
            String[] w = in.readLine().split(" ");
            boolean book = w[0].equals("book");
            List<String> names = new ArrayList<>();
            Deque<Integer> crashes = new ArrayDeque<>();
            world.tookPlace = new ArrayList<>();
            for (int i = 3; i < w.length; i++) {
                String[] s = w[i].split(":");
                names.add(s[0]);
                world.steps.put(w[1] + " " + s[0], new World.Step(s[1], Integer.parseInt(s[2])));
            }
            if (book && !w[2].equals("-")) for (String x : w[2].split(",")) crashes.add(Integer.parseInt(x));
            boolean started = !book, over = false;
            while (!over) {
                world.left = crashes.isEmpty() ? 0 : crashes.poll();
                try {
                    if (started) {
                        runner = server();
                    } else {
                        started = true;
                        runner.start(w[1], List.copyOf(names));
                    }
                    over = true;
                } catch (Crash e) {
                    // The next turn starts the server again.
                }
            }
            out.append(book ? w[1] : "restart").append(' ');
            out.append(world.tookPlace.isEmpty() ? "-" : String.join(" ", world.tookPlace)).append('\n');
        }
        System.out.print(out);
    }
}
