import java.io.*;
import java.util.*;

// Write the class Student here: a constructor Student(String name), int roll(), String name(), static int total().
class Student {
    Student(String name) {}
    int roll() { return 0; }
    String name() { return ""; }
    static int total() { return 0; }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        ArrayList<Student> all = new ArrayList<>();
        for (int i = 0; i < q; i++) {
            String cmd = in.next();
            if (cmd.equals("join")) {
                Student s = new Student(in.next());
                all.add(s);
                System.out.println(s.roll());
            } else if (cmd.equals("total")) {
                System.out.println(Student.total());
            } else {
                int k = in.nextInt();
                if (k <= all.size()) System.out.println(all.get(k - 1).name() + " " + all.get(k - 1).roll());
                else System.out.println("none");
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
