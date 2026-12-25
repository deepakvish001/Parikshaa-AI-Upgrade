import java.io.*;
import java.util.*;

public class Main {
    // Return {count, longest}.
    static long[] agreeingStretches(int[] a, int[] b) {
        java.util.Random rng = new java.util.Random();
        long[] weight = new long[100001];
        for (int i = 0; i < weight.length; i++) weight[i] = rng.nextLong();
        int n = a.length;
        long[] total = new long[n + 1];
        for (int i = 0; i < n; i++) {
            total[i + 1] = total[i] + weight[a[i]] - weight[b[i]];  // viz: night
        }
        long[] sorted = total.clone();
        java.util.Arrays.sort(sorted);
        int[] first = new int[n + 1];
        java.util.Arrays.fill(first, -1);
        int[] seen = new int[n + 1];
        long count = 0;
        long longest = 0;
        for (int i = 0; i <= n; i++) {
            int id = java.util.Arrays.binarySearch(sorted, total[i]);
            count += seen[id]++;
            if (first[id] < 0) first[id] = i;
            longest = Math.max(longest, i - first[id]);
        }
        return new long[] {count, longest};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        int[] b = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int i = 0; i < n; i++) b[i] = in.nextInt();
        long[] answer = agreeingStretches(a, b);
        System.out.println(answer[0] + " " + answer[1]);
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
