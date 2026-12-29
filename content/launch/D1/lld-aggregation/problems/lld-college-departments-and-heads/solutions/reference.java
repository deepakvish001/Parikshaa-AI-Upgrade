import java.io.*;
import java.util.*;

class Teacher {
    private static final int LIMIT = 20;
    private final String name;
    private int hours = 0;

    Teacher(String name) { this.name = name; }

    String name() { return name; }

    int hours() { return hours; }

    boolean changeHours(int change) {
        if (hours + change > LIMIT) return false;
        hours += change;
        return true;
    }
}

class Department {
    private final String name;
    private Department parent = null;
    private final List<Department> children = new ArrayList<>();
    private Teacher head = null;
    private final Map<Teacher, Integer> teaching = new HashMap<>();

    Department(String name) { this.name = name; }

    Department open(String name) {
        Department child = new Department(name);
        child.parent = this;
        children.add(child);
        return child;
    }

    String path() { return parent == null ? name : parent.path() + "/" + name; }

    void setHead(Teacher teacher) { head = teacher; }

    Teacher head() { return head == null && parent != null ? parent.head() : head; }

    boolean engage(Teacher teacher, int hours) {
        if (!teacher.changeHours(hours - teaching.getOrDefault(teacher, 0))) return false;
        teaching.put(teacher, hours);
        return true;
    }

    int hours() {
        int sum = 0;
        for (int h : teaching.values()) sum += h;
        for (Department child : children) sum += child.hours();
        return sum;
    }

    List<String> people() {
        Set<String> names = new TreeSet<>();
        collect(names);
        return new ArrayList<>(names);
    }

    private void collect(Set<String> names) {
        if (head != null) names.add(head.name());
        for (Teacher teacher : teaching.keySet()) names.add(teacher.name());
        for (Department child : children) child.collect(names);
    }

    void close() {
        for (Department child : new ArrayList<>(children)) child.close();
        for (Map.Entry<Teacher, Integer> e : teaching.entrySet()) e.getKey().changeHours(-e.getValue());
        teaching.clear();
        head = null;
        if (parent != null) parent.children.remove(this);
        parent = null;
    }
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
