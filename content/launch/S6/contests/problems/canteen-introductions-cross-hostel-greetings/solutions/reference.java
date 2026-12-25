import java.io.*;
import java.util.*;

public class Main {
    static int find(int[] up, int v) {
        while (up[v] != v) {
            up[v] = up[up[v]];
            v = up[v];
        }
        return v;
    }

    // hostel[i] is the hostel of student i + 1. Return the total after each introduction.
    static long[] greetingCounts(int n, int[] hostel, int[] a, int[] b) {
        int[] up = new int[n];
        int[] size = new int[n];
        java.util.ArrayList<java.util.HashMap<Integer, Integer>> tally = new java.util.ArrayList<>();
        for (int i = 0; i < n; i++) {
            up[i] = i;
            size[i] = 1;
            java.util.HashMap<Integer, Integer> one = new java.util.HashMap<>();
            one.put(hostel[i], 1);
            tally.add(one);
        }
        long pairs = 0;
        long[] result = new long[a.length];
        for (int j = 0; j < a.length; j++) {
            int x = find(up, a[j] - 1), y = find(up, b[j] - 1);
            if (x != y) {
                if (tally.get(x).size() < tally.get(y).size()) {
                    int t = x;
                    x = y;
                    y = t;
                }
                java.util.HashMap<Integer, Integer> big = tally.get(x);
                long same = 0;
                for (java.util.Map.Entry<Integer, Integer> e : tally.get(y).entrySet()) {
                    int have = big.getOrDefault(e.getKey(), 0);
                    same += (long) have * e.getValue();
                    big.put(e.getKey(), have + e.getValue());
                }
                pairs += (long) size[x] * size[y] - same;
                size[x] += size[y];
                up[y] = x;
            }
            result[j] = 2 * pairs;  // viz: meet
        }
        return result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int[] hostel = new int[n];
        for (int i = 0; i < n; i++) hostel[i] = in.nextInt();
        int[] a = new int[m];
        int[] b = new int[m];
        for (int j = 0; j < m; j++) {
            a[j] = in.nextInt();
            b[j] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long total : greetingCounts(n, hostel, a, b)) out.append(total).append('\n');
        System.out.print(out);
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
