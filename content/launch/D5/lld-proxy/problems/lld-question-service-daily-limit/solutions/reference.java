import java.io.*;
import java.util.*;

interface Answers {
    String ask(String user, String question);
}

interface Clock {
    int today();
}

class LimitedAnswers implements Answers {
    private final Answers real;
    private final Clock clock;
    private final int limit;
    private int day;
    private final Map<String, Integer> used = new HashMap<>();
    private final Map<String, Integer> refused = new HashMap<>();

    LimitedAnswers(Answers real, Clock clock, int limit) {
        this.real = real;
        this.clock = clock;
        this.limit = limit;
        this.day = clock.today();
    }

    private void startNewDay() {
        if (clock.today() == day) return;
        day = clock.today();
        used.clear();
    }

    public String ask(String user, String question) {
        if (used(user) >= limit) {
            refused.merge(user, 1, Integer::sum);
            return "limit";
        }
        String reply = real.ask(user, question);
        if (!reply.equals("busy")) used.merge(user, 1, Integer::sum);
        return reply;
    }

    int used(String user) {
        startNewDay();
        return used.getOrDefault(user, 0);
    }

    int refused(String user) { return refused.getOrDefault(user, 0); }

    List<String> topUsers(int k) {
        startNewDay();
        List<String> users = new ArrayList<>(used.keySet());
        users.sort((a, b) -> used.get(a).equals(used.get(b)) ? a.compareTo(b) : used.get(b) - used.get(a));
        return new ArrayList<>(users.subList(0, Math.min(k, users.size())));
    }
}

// ---- The program around your classes. ----
class Days implements Clock {
    int day = 1;

    public int today() { return day; }
}

class DoubtService implements Answers {
    boolean busy = false;
    int reached = 0;

    public String ask(String user, String question) {
        reached++;
        return busy ? "busy" : user + "/" + question;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Days days = new Days();
        DoubtService service = new DoubtService();
        Map<String, LimitedAnswers> made = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "limiter" -> made.put(in.next(), new LimitedAnswers(service, days, in.nextInt()));
                case "over" -> {
                    String name = in.next();
                    int limit = in.nextInt();
                    made.put(name, new LimitedAnswers(made.get(in.next()), days, limit));
                }
                case "ask" -> out.append(made.get(in.next()).ask(in.next(), in.next())).append('\n');
                case "used" -> out.append(made.get(in.next()).used(in.next())).append('\n');
                case "refused" -> out.append(made.get(in.next()).refused(in.next())).append('\n');
                case "top" -> {
                    List<String> top = made.get(in.next()).topUsers(in.nextInt());
                    out.append(top.isEmpty() ? "-" : String.join(" ", top)).append('\n');
                }
                case "day" -> days.day += in.nextInt();
                case "busy" -> service.busy = in.next().equals("on");
                default -> out.append(service.reached).append('\n');
            }
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
