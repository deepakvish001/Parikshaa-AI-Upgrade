import java.io.*;
import java.util.*;

interface Grade {
    String name();

    boolean fits(int marks);
}

class AtLeast implements Grade {
    private final String name;
    private final int least;

    AtLeast(String name, int least) {
        this.name = name;
        this.least = least;
    }

    public String name() { return name; }

    public boolean fits(int marks) { return marks >= least; }
}

class GradePolicy {
    private final List<Grade> grades = new ArrayList<>(); // the first to ask stands last

    GradePolicy() {
        addGrade(new AtLeast("c", 40));
        addGrade(new AtLeast("b", 60));
        addGrade(new AtLeast("a", 75));
    }

    void addGrade(Grade grade) { grades.add(grade); }

    String gradeOf(int marks) {
        for (int i = grades.size() - 1; i >= 0; i--) {
            if (grades.get(i).fits(marks)) return grades.get(i).name();
        }
        return "f";
    }

    List<String> names() {
        List<String> names = new ArrayList<>();
        for (int i = grades.size() - 1; i >= 0; i--) names.add(grades.get(i).name());
        return names;
    }
}

// ---- The program around your classes. ----
class Between implements Grade {
    private final String name;
    private final int low, high;

    Between(String name, int low, int high) {
        this.name = name;
        this.low = low;
        this.high = high;
    }

    public String name() { return name; }

    public boolean fits(int marks) { return low <= marks && marks <= high; }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        GradePolicy policy = new GradePolicy();
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "new" -> policy = new GradePolicy();
                case "atleast" -> policy.addGrade(new AtLeast(in.next(), in.nextInt()));
                case "between" -> policy.addGrade(new Between(in.next(), in.nextInt(), in.nextInt()));
                case "grade" -> out.append(policy.gradeOf(in.nextInt())).append('\n');
                default -> out.append(String.join(" ", policy.names())).append('\n');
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
