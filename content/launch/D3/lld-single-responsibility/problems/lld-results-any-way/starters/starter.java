import java.io.*;
import java.util.*;

interface Way {
    boolean deliver(String text);
}

// The old classes: the student writes and sends the SMS, the office has one phone.
class Student {
    private final String name;
    private final Map<String, Integer> marks = new HashMap<>();

    Student(String name) { this.name = name; }

    String name() { return name; }

    void addMark(String subject, int mark) { marks.put(subject, mark); }

    int average() {
        int sum = 0;
        for (int m : marks.values()) sum += m;
        return marks.isEmpty() ? 0 : sum / marks.size();
    }

    boolean passed() {
        for (int m : marks.values()) if (m < 35) return false;
        return !marks.isEmpty();
    }

    boolean sendSms(Way phone) {
        return phone.deliver(name + " " + average() + " " + (passed() ? "pass" : "fail"));
    }
}

class ResultOffice {
    private Way phone = null;

    void addWay(Way way) { phone = way; } // TODO: there may be many ways now

    int send(Student student) {
        if (phone == null) return 0;
        return student.sendSms(phone) ? 1 : 0;
    }
}

// ---- The program around your classes. ----
class LimitedWay implements Way {
    private final String kind;
    private final StringBuilder out;
    private int left;

    LimitedWay(String kind, int limit, StringBuilder out) {
        this.kind = kind;
        this.left = limit;
        this.out = out;
    }

    public boolean deliver(String text) {
        if (left == 0) return false;
        left--;
        out.append(kind).append(": ").append(text).append('\n');
        return true;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, ResultOffice> offices = Map.of("day", new ResultOffice(), "night", new ResultOffice());
        Map<String, Student> students = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next(), first = in.next();
            if (name.equals("way")) {
                offices.get(first).addWay(new LimitedWay(in.next(), in.nextInt(), out));
                continue;
            }
            Student student = students.computeIfAbsent(name.equals("send") ? in.next() : first, Student::new);
            if (name.equals("mark")) student.addMark(in.next(), in.nextInt());
            else if (name.equals("average")) out.append(student.average()).append('\n');
            else {
                int sent = offices.get(first).send(student);
                out.append("sent ").append(sent).append('\n');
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
