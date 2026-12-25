import java.io.*;
import java.util.*;

public class Main {
    // Every token is at most k places from its sorted place. Return the sorted array.
    static int[] sortNearly(int n, int k, int[] tokens) {
        java.util.PriorityQueue<Integer> heap = new java.util.PriorityQueue<>();
        int[] res = new int[n];
        int size = 0;
        for (int x : tokens) {
            heap.add(x);  // viz: add
            if (heap.size() > k) res[size++] = heap.poll();  // viz: take
        }
        while (!heap.isEmpty()) res[size++] = heap.poll();
        return res;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int[] tokens = new int[n];
        for (int i = 0; i < n; i++) tokens[i] = in.nextInt();
        int[] res = sortNearly(n, k, tokens);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < res.length; i++) {
            if (i > 0) out.append(' ');
            out.append(res[i]);
        }
        System.out.println(out);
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
