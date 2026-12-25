import java.io.*;
import java.util.*;

public class Main {
    // a[i] is the brightness of bulb i. Return the smallest code x, or -1.
    static int hillCode(int n, int[] a) {
        int[] bit = new int[n], afterOne = new int[n], afterZero = new int[n];
        for (int i = 0; i + 1 < n; i++) {
            int differ = a[i] ^ a[i + 1];
            if (differ == 0) return -1;
            bit[i] = Integer.highestOneBit(differ);
        }
        for (int i = n - 2; i >= 0; i--) {
            boolean set = (a[i] & bit[i]) != 0;
            afterOne[i] = afterOne[i + 1] | (set ? 0 : bit[i]);
            afterZero[i] = afterZero[i + 1] | (set ? bit[i] : 0);
        }
        int best = -1, one = 0, zero = 0;
        for (int peak = 0; peak < n; peak++) {
            int ones = one | afterOne[peak];
            if ((ones & (zero | afterZero[peak])) == 0 && (best < 0 || ones < best)) {  // viz: peak
                best = ones;
            }
            if (peak < n - 1) {
                if ((a[peak] & bit[peak]) != 0) one |= bit[peak];
                else zero |= bit[peak];
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(hillCode(n, a));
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
