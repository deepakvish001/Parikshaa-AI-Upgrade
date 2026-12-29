import java.io.*;
import java.util.*;

class Teacher {
    Teacher(String name) {} // TODO

    String name() { return ""; }

    int hours() { return 0; }
}

class Department {
    Department(String name) {}

    Department open(String name) { return new Department(name); }

    String path() { return ""; }

    void setHead(Teacher teacher) {}

    Teacher head() { return null; }

    boolean engage(Teacher teacher, int hours) { return false; }

    int hours() { return 0; }

    List<String> people() { return new ArrayList<>(); }

    void close() {}
}

// ---- The program around your classes. ----
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Department> departments = new HashMap<>();
        Map<String, Teacher> teachers = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next(), a = in.next(), line = null;
            boolean two = name.equals("open") || name.equals("engage");
            boolean staff = name.equals("head") || name.equals("engage");
            String b = two || staff || name.equals("top") ? in.next() : "", c = two ? in.next() : "";
            Department department = departments.get(a);
            Teacher teacher = teachers.get(staff ? b : a);
            if (name.equals("teacher")) {
                if (teacher != null) line = "taken";
                else teachers.put(a, new Teacher(a));
            } else if (name.equals("top") || name.equals("open")) {
                if (department != null) line = "taken";
                else if (name.equals("top")) departments.put(a, new Department(b));
                else if (!departments.containsKey(b)) line = "unknown";
                else departments.put(a, departments.get(b).open(c));
            } else if (name.equals("load")) {
                line = teacher == null ? "unknown" : Integer.toString(teacher.hours());
            } else if (department == null || (staff && teacher == null)) {
                line = "unknown";
            } else {
                switch (name) {
                    case "head" -> department.setHead(teacher);
                    case "engage" -> line = department.engage(teacher, Integer.parseInt(c)) ? "yes" : "no";
                    case "who" -> line = department.head() == null ? "nobody" : department.head().name();
                    case "path" -> line = department.path();
                    case "hours" -> line = Integer.toString(department.hours());
                    case "people" -> {
                        List<String> names = department.people();
                        line = names.isEmpty() ? "-" : String.join(" ", names);
                    }
                    default -> department.close();
                }
            }
            if (line != null) out.append(line).append('\n');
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
