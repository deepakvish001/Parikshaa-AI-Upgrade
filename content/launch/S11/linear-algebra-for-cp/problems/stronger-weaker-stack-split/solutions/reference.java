import java.io.*;
import java.util.*;

public class Main {
    static long bestWeakerBundle(long[] codes) {
        long total = 0;
        for (long c : codes) {
            total ^= c;  // viz: total
        }
        long top = Long.highestOneBit(total);
        long pivot = 0;
        long[] basis = new long[60];
        for (long c : codes) {
            long v = c;
            if ((v & top) != 0) {
                if (pivot == 0) pivot = v;
                v ^= pivot;
            }
            while (v != 0) {  // viz: add
                int b = 63 - Long.numberOfLeadingZeros(v);
                if (basis[b] == 0) {
                    basis[b] = v;
                    break;
                }
                v ^= basis[b];
            }
        }
        long best = 0;
        for (int b = 59; b >= 0; b--)
            if ((best ^ basis[b]) > best) best ^= basis[b];
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] codes = new long[n];
        for (int i = 0; i < n; i++) codes[i] = in.nextLong();
        System.out.println(bestWeakerBundle(codes));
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
