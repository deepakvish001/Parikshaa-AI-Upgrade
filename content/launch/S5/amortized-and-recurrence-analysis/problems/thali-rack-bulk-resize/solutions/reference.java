import java.io.*;
import java.util.*;

public class Main {
    // The rack: cap slots, size thalis on it, copies = thalis moved so far. All three can pass 2^31.
    static long cap = 1, size = 0, copies = 0;

    // k thalis arrive one by one. A thali that finds the rack full first doubles it (moving every thali).
    // We jump over whole runs of free slots, so the loop runs once per doubling, not once per thali.
    static void addThalis(long k) {
        while (k > 0) {
            if (size == cap) {
                copies += size;
                cap *= 2;  // viz: grow
            }
            long take = Math.min(cap - size, k);
            size += take;
            k -= take;
        }
    }

    // k thalis leave one by one. After a thali leaves, if cap > 1 and 4 * size <= cap, the rack is
    // halved and the remaining thalis are moved. We jump straight to the next size that triggers it.
    static void removeThalis(long k) {
        while (k > 0) {
            if (cap == 1) {
                size -= k;
                k = 0;
                break;
            }
            long low = cap / 4;      // the rack is halved when size reaches low
            long need = size - low;  // removals until that happens; at least 1
            if (k < need) {
                size -= k;
                k = 0;
            } else {
                size = low;
                k -= need;
                copies += size;
                cap /= 2;  // viz: shrink
            }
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

// Reads words and numbers fast. You only call in.next() / in.nextInt() / in.nextLong().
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
