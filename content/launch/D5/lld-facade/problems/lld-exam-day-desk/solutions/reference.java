import java.io.*;
import java.util.*;

class Students {
    final Map<Integer, Integer> classes = new HashMap<>();

    int classOf(int roll) { return classes.getOrDefault(roll, 0); }
}

class Fees {
    final Map<Integer, Integer> dues = new HashMap<>();

    int due(int roll) { return dues.getOrDefault(roll, 0); }
}

class Seating {
    private final TreeSet<Integer> empty = new TreeSet<>();
    private final Map<Integer, Integer> taken = new HashMap<>();

    Seating(int size) {
        for (int seat = 1; seat <= size; seat++) empty.add(seat);
    }

    int seatOf(int roll) { return taken.getOrDefault(roll, 0); }

    int free() { return empty.size(); }

    int give(int roll) {
        int seat = empty.pollFirst();
        taken.put(roll, seat);
        System.out.println("give " + roll + " " + seat);
        return seat;
    }

    void giveBack(int roll) {
        int seat = taken.remove(roll);
        empty.add(seat);
        System.out.println("back " + roll + " " + seat);
    }
}

class Papers {
    String paperFor(int klass, int seat) { return klass + "" + "abc".charAt(seat % 3); }
}

class ExamDesk {
    private final Students students;
    private final Fees fees;
    private final Seating seating;
    private final Papers papers;

    ExamDesk(Students students, Fees fees, Seating seating, Papers papers) {
        this.students = students;
        this.fees = fees;
        this.seating = seating;
        this.papers = papers;
    }

    private String problem(int roll) {
        if (students.classOf(roll) == 0) return "unknown";
        return fees.due(roll) > 0 ? "fees" : "";
    }

    String arrive(int roll) {
        String problem = problem(roll);
        if (!problem.isEmpty()) return problem;
        int seat = seating.seatOf(roll);
        if (seat == 0) {
            if (seating.free() == 0) return "full";
            seat = seating.give(roll);
        }
        return "seat " + seat + " paper " + papers.paperFor(students.classOf(roll), seat);
    }

    boolean arriveGroup(List<Integer> rolls) {
        List<Integer> waiting = new ArrayList<>();
        for (int roll : rolls) {
            if (!problem(roll).isEmpty()) return false;
            if (seating.seatOf(roll) == 0) waiting.add(roll);
        }
        if (waiting.size() > seating.free()) return false;
        for (int roll : waiting) seating.give(roll);
        return true;
    }

    boolean leave(int roll) {
        if (seating.seatOf(roll) == 0) return false;
        seating.giveBack(roll);
        return true;
    }
}

// ---- The program around your classes. ----
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        Students students = null;
        Fees fees = null;
        Seating seating = null;
        Map<String, ExamDesk> desks = new HashMap<>();
        for (int q = Integer.parseInt(in.readLine().trim()); q > 0; q--) {
            String[] p = in.readLine().trim().split(" ");
            List<Integer> a = new ArrayList<>();
            for (int i = 1; i < p.length; i++) if (Character.isDigit(p[i].charAt(0))) a.add(Integer.parseInt(p[i]));
            ExamDesk desk = p.length > 1 ? desks.get(p[1]) : null;
            switch (p[0]) {
                case "hall" -> {
                    students = new Students();
                    fees = new Fees();
                    seating = new Seating(a.get(0));
                    Papers papers = new Papers();
                    desks.put("a", new ExamDesk(students, fees, seating, papers));
                    desks.put("b", new ExamDesk(students, fees, seating, papers));
                }
                case "student" -> students.classes.put(a.get(0), a.get(1));
                case "owes" -> fees.dues.put(a.get(0), a.get(1));
                case "office" -> {
                    int roll = a.get(0);
                    if (students.classOf(roll) > 0 && seating.seatOf(roll) == 0 && seating.free() > 0) seating.give(roll);
                }
                case "arrive" -> System.out.println(desk.arrive(a.get(0)));
                case "group" -> System.out.println(desk.arriveGroup(a) ? "seated" : "refused");
                case "leave" -> System.out.println(desk.leave(a.get(0)) ? "left" : "refused");
                default -> System.out.println(seating.free());
            }
        }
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
