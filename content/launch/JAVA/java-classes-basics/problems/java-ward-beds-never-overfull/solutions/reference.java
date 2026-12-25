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
            int t = in.nextInt(), w = in.nextInt(), k = in.nextInt();
            Ward ward = w == 1 ? first : second;
            boolean ok = t == 1 ? ward.admit(k) : ward.discharge(k);
            out.append(ok ? "yes " : "no ").append(ward.used()).append('\n');
        }
        System.out.print(out);
    }
}

class Ward {
    private final int beds;
    private int used;

    Ward(int beds) {
        this.beds = beds;
    }

    boolean admit(int k) {
        if (k <= 0 || k > beds - used) return false;
        used += k;
        return true;
    }

    boolean discharge(int k) {
        if (k <= 0 || k > used) return false;
        used -= k;
        return true;
    }

    int used() {
        return used;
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
