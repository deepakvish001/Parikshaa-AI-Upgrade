import java.io.*;
import java.util.*;

public class Main {
    // The litre burnt on the km from t to t + 1 can be bought at any pump t - k + 1 .. t (the tank holds
    // k litres), and at no other pump. So the cheapest trip pays, for every km t, the lowest price in that
    // window. The deque is an int array with head and tail: pumps whose prices rise from front to back.
    static long cheapestTrip(long[] c, int k) {
        int n = c.length;
        long total = 0;
        int[] dq = new int[n];
        int head = 0, tail = 0;
        for (int t = 0; t < n; t++) {
            while (tail > head && c[dq[tail - 1]] >= c[t]) tail--;
            dq[tail++] = t;  // viz: push
            if (dq[head] <= t - k) head++;  // that pump is more than a full tank behind
            total += c[dq[head]];  // viz: pay
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        long[] c = new long[n];
        for (int i = 0; i < n; i++) c[i] = in.nextLong();
        System.out.println(cheapestTrip(c, k));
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
