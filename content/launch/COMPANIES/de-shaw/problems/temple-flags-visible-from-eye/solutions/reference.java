import java.io.*;
import java.util.*;

public class Main {
    static int size;
    static int[] top, seen;
    static int countFrom(int node, int eye) {
        int total = 0;
        while (true) {
            if (top[node] <= eye) return total;
            if (node >= size) return total + 1;
            int left = 2 * node;
            if (top[left] <= eye) node = left + 1;
            else { total += seen[node] - seen[left]; node = left; }
        }
    }
    static void pull(int node) {
        int left = 2 * node;
        top[node] = Math.max(top[left], top[left + 1]);
        seen[node] = seen[left] + countFrom(left + 1, top[left]);
    }
    // events are {1, i, v} or {2, l, e}, poles numbered from 1. Return the answers of type 2.
    static List<Integer> countSeen(int[] heights, int[][] events) {
        int n = heights.length;
        size = 1;
        while (size < n) size *= 2;
        top = new int[2 * size];
        seen = new int[2 * size];
        for (int i = 0; i < n; i++) { top[size + i] = heights[i]; seen[size + i] = 1; }
        for (int node = size - 1; node > 0; node--) pull(node);
        List<Integer> answers = new ArrayList<>();
        for (int[] ev : events) {
            int node = size + ev[1] - 1;
            if (ev[0] == 1) {
                top[node] = ev[2];
                for (node /= 2; node > 0; node /= 2) pull(node);
                continue;
            }
            int eye = ev[2], total = 0;
            while (node > 0) {
                total += countFrom(node, eye);  // viz: block
                eye = Math.max(eye, top[node]);
                while ((node & 1) == 1) node /= 2;
                if (node > 0) node++;
            }
            answers.add(total);
        }
        return answers;
    }
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] heights = new int[n];
        for (int i = 0; i < n; i++) heights[i] = in.nextInt();
        int[][] events = new int[q][3];
        for (int[] ev : events) for (int k = 0; k < 3; k++) ev[k] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int answer : countSeen(heights, events)) out.append(answer).append('\n');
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
