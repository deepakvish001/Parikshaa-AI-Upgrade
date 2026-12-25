import java.io.*;
import java.util.*;

class Student {
    private static int count = 0;
    private final int roll;
    private final String name;

    Student(String name) {
        int mine = 0;
        mine++;
        count++;
        this.roll = mine;
        this.name = name;
    }

    int roll() {
        return roll;
    }

    String name() {
        return name;
    }

    static int total() {
        return count;
    }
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
