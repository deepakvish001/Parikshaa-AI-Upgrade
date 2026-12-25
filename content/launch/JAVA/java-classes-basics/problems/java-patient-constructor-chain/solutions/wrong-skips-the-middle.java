import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        while (q-- > 0) {
            int k = in.nextInt();
            Patient p;
            if (k == 1) p = new Patient(in.next());
            else if (k == 2) p = new Patient(in.next(), in.nextInt());
            else p = new Patient(in.next(), in.nextInt(), in.next());
            System.out.println(p);
        }
    }
}

class Patient {
    private final String name;
    private final int age;
    private final String ward;

    Patient(String name, int age, String ward) {
        this.name = name;
        this.age = age < 0 || age > 120 ? 0 : age;
        this.ward = ward;
        System.out.println("full");
    }

    Patient(String name, int age) {
        this(name, age, "general");
        System.out.println("two");
    }

    Patient(String name) {
        this(name, -1, "general");
        System.out.println("one");
    }

    @Override
    public String toString() {
        return name + " " + age + " " + ward;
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
