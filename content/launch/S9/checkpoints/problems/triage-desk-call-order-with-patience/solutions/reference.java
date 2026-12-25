import java.io.*;
import java.util.*;

public class Main {
    // u[i] is the urgency of patient i + 1. Return the patient numbers in call order.
    static int[] callOrder(int k, int[] u) {
        int n = u.length;
        PriorityQueue<int[]> heap = new PriorityQueue<>((a, b) -> a[0] != b[0] ? Integer.compare(b[0], a[0]) : Integer.compare(a[1], b[1]));
        for (int i = 0; i < n; i++) heap.add(new int[] {u[i], i});
        boolean[] called = new boolean[n];
        int[] order = new int[n];
        int first = 0;
        for (int t = 0; t < n; t++) {
            while (called[first]) first++;
            int who;
            if (t - first >= k) {
                who = first;  // viz: forced
            } else {
                while (called[heap.peek()[1]]) heap.poll();
                who = heap.poll()[1];  // viz: urgent
            }
            called[who] = true;
            order[t] = who + 1;
        }
        return order;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] u = new int[n];
        for (int i = 0; i < n; i++) u[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int x : callOrder(k, u)) out.append(x).append(' ');
        System.out.println(out.toString().trim());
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
