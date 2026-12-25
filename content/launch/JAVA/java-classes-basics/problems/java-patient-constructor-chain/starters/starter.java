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

// Write the class Patient here: three constructors and toString.
class Patient {
    Patient(String name) {}
    Patient(String name, int age) {}
    Patient(String name, int age, String ward) {}
    public String toString() { return ""; }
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
