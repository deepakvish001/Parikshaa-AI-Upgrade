import java.io.*;
import java.util.*;

public class Main {
    static int[] count = new int[100001];
    static int[][] divisors = new int[100001][];

    static void prepare(int x) {
        if (divisors[x] != null) return;
        int[] list = new int[64];
        list[0] = 1;
        int size = 1, rest = x;
        for (int p = 2; rest > 1; p++) {
            if ((long) p * p > rest) p = rest;
            if (rest % p != 0) continue;
            while (rest % p == 0) rest /= p;
            for (int k = 0; k < size; k++) list[size + k] = -list[k] * p;
            size *= 2;
        }
        divisors[x] = java.util.Arrays.copyOf(list, size);
    }

    static void change(int x, int delta) {
        for (int d : divisors[x]) count[Math.abs(d)] += delta;
    }

    static int[] farthestPair(int[] a) {
        int n = a.length;
        for (int x : a) {
            prepare(x);
            change(x, 1);
        }
        int best = 0, start = 0, low = 0;
        for (int i = 0; i < n; i++) {
            int need = i + best + 1;  // viz: at
            while (low < need && low < n) change(a[low++], -1);
            while (low < n) {
                long coprime = 0;
                for (int d : divisors[a[i]]) coprime += d > 0 ? count[d] : -count[-d];
                if (coprime <= 0) break;
                best++; start = i + 1;  // viz: grow
                change(a[low++], -1);
            }
        }
        return new int[] {best, start};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[] answer = farthestPair(a);
        System.out.println(answer[0] == 0 ? "-1" : answer[0] + " " + answer[1]);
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
