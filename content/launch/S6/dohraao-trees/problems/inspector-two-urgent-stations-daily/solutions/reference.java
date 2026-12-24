import java.io.*;
import java.util.*;

public class Main {
    static long waitingCost(int n, int[] parent, int[] u) {
        List<List<Integer>> children = new ArrayList<>();
        for (int i = 0; i <= n; i++) children.add(new ArrayList<>());
        for (int i = 2; i <= n; i++) children.get(parent[i]).add(i);
        PriorityQueue<Integer> heap = new PriorityQueue<>((a, b) -> u[a] != u[b] ? u[b] - u[a] : a - b);
        heap.add(1);
        long today = 0, total = 0;
        int[] picked = new int[2];
        while (!heap.isEmpty()) {
            today++;
            int size = 0;
            while (!heap.isEmpty() && size < 2) {
                int station = heap.poll();
                picked[size++] = station;
                total += u[station] * today;  // viz: check
            }
            for (int k = 0; k < size; k++)
                for (int c : children.get(picked[k])) heap.add(c);
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] u = new int[n + 1];
        int[] parent = new int[n + 1];
        for (int i = 1; i <= n; i++) u[i] = in.nextInt();
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        System.out.println(waitingCost(n, parent, u));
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
