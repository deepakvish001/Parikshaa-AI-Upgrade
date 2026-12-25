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
        // TODO: your code here
        return new ArrayList<>();
    }
    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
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
