import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int a = in.nextInt(), b = in.nextInt(), q = in.nextInt();
        Ward first = new Ward(a);
        Ward second = new Ward(b);
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int t = in.nextInt(), w = in.nextInt();
            Ward ward = w == 1 ? first : second;
            if (t == 1) out.append(ward.admit(in.next()));
            else if (t == 2) out.append(ward.discharge(in.next()));
            else out.append(ward);
            out.append('\n');
        }
        System.out.print(out);
    }
}

// Write the classes Bed and Ward here.
class Ward {
    Ward(int n) {}
    int admit(String name) { return 0; }
    int discharge(String name) { return 0; }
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
