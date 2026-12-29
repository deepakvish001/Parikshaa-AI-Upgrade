import java.io.*;
import java.util.*;

class Student {
    Student(String name) {} // TODO

    String name() { return ""; }

    boolean enrol(Course course) { return false; }

    boolean drop(Course course) { return false; }

    List<Course> courses() { return new ArrayList<>(); }
}

class Course {
    Course(String name) {}

    String name() { return ""; }

    boolean enrol(Student student) { return false; }

    boolean drop(Student student) { return false; }

    List<Student> students() { return new ArrayList<>(); }
}

// ---- The program around your classes. ----
public class Main {
    static final Map<String, Student> students = new HashMap<>();
    static final Map<String, Course> courses = new HashMap<>();

    static Student student(String name) { return students.computeIfAbsent(name, Student::new); }

    static Course course(String name) { return courses.computeIfAbsent(name, Course::new); }

    static String word(boolean answer) { return answer ? "yes" : "no"; }

    static String row(List<String> names) { return names.isEmpty() ? "-" : String.join(" ", names); }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        for (int q = in.nextInt(); q > 0; q--) {
            String what = in.next(), a = in.next();
            List<String> names = new ArrayList<>();
            switch (what) {
                case "enrol" -> out.append(word(student(a).enrol(course(in.next()))));
                case "admit" -> out.append(word(course(a).enrol(student(in.next()))));
                case "drop" -> out.append(word(student(a).drop(course(in.next()))));
                case "remove" -> out.append(word(course(a).drop(student(in.next()))));
                case "courses" -> {
                    for (Course c : student(a).courses()) names.add(c.name());
                    out.append(row(names));
                }
                case "students" -> {
                    for (Student s : course(a).students()) names.add(s.name());
                    out.append(row(names));
                }
                default -> {
                    student(a).courses().clear();
                    course(in.next()).students().clear();
                    continue;
                }
            }
            out.append('\n');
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
