import java.io.*;
import java.util.*;

public class Main {
    static long cap = 1, size = 0, copies = 0;

    static void addThalis(long k) {
        while (k > 0) {
            if (size == cap) {
                copies += size;
                cap *= 2;
            }
            long take = Math.min(cap - size, k);
            size += take;
            k -= take;
        }
    }

    // Bug: removes all k thalis first and only then halves the rack, moving the FINAL number of
    // thalis at every halving. One by one, each halving moves the thalis present at that moment.
    static void removeThalis(long k) {
        size -= k;
        while (cap > 1 && 4 * size <= cap) {
            copies += size;
            cap /= 2;
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        for (int i = 0; i < q; i++) {
            String op = in.next();
            long k = in.nextLong();
            if (op.equals("+")) addThalis(k);
            else removeThalis(k);
        }
        System.out.println(copies + " " + cap);
    }
}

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
