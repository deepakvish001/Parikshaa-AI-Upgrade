import java.io.*;
import java.util.*;

public class Main {
    // Wrong: the method is right, but the answer is an int. With 10^5 cards the number of pairs
    // can reach about 5 * 10^9, past 2^31 - 1, and the int wraps around to a wrong number.
    static int countPairs(int[] a, int target) {
        int top = 0;
        for (int x : a)
            if (x > top) top = x;
        int[] cnt = new int[top + 1];
        int pairs = 0;
        for (int x : a) {
            int need = target - x;
            if (need >= 0 && need <= top) pairs += cnt[need];
            cnt[x]++;
        }
        return pairs;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), target = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(countPairs(a, target));
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
