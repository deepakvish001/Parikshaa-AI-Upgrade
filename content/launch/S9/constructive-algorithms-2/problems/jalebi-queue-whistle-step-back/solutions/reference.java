import java.io.*;
import java.util.*;

public class Main {
    // queue lists the tokens from front to back. Return one group string per whistle.
    static List<String> whistlePlan(int n, int[] queue) {
        int[] place = new int[n + 1];
        int[] block = new int[n + 1];
        for (int i = 0; i < n; i++) place[queue[i]] = i;
        for (int v = 2; v <= n; v++) {
            block[v] = block[v - 1] + (place[v] < place[v - 1] ? 1 : 0);  // viz: scan
        }
        List<String> plan = new ArrayList<>();
        for (int bit = 0; (block[n] >> bit) > 0; bit++) {
            char[] group = new char[n];
            for (int v = 1; v <= n; v++) group[v - 1] = (block[v] >> bit & 1) == 1 ? '1' : '0';
            plan.add(new String(group));  // viz: call
        }
        return plan;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] queue = new int[n];
        for (int i = 0; i < n; i++) queue[i] = in.nextInt();
        List<String> plan = whistlePlan(n, queue);
        System.out.println(plan.size());
        for (String group : plan) System.out.println(group);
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
