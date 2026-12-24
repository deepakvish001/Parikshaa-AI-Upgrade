import java.io.*;
import java.util.*;

public class Main {
    static int reach(List<Integer>[] near, int x) {
        boolean[] seen = new boolean[near.length];
        seen[x] = true;
        int[] todo = new int[near.length];
        int size = 1;
        todo[0] = x;
        for (int k = 0; k < size; k++)
            for (int b : near[todo[k]])
                if (!seen[b]) {
                    seen[b] = true;
                    todo[size++] = b;  // viz: reach
                }
        return size - 1;
    }

    @SuppressWarnings("unchecked")
    static int[] turnRange(int n, int[][] rules, int x) {
        List<Integer>[] after = new List[n + 1], before = new List[n + 1];
        for (int i = 0; i <= n; i++) {
            after[i] = new ArrayList<>();
            before[i] = new ArrayList<>();
        }
        int[] waiting = new int[n + 1], order = new int[n];
        for (int[] rule : rules) {
            after[rule[0]].add(rule[1]);
            before[rule[1]].add(rule[0]);
            waiting[rule[1]]++;
        }
        int size = 0;
        for (int i = 1; i <= n; i++)
            if (waiting[i] == 0) order[size++] = i;
        for (int k = 0; k < size; k++)
            for (int b : after[order[k]])
                if (--waiting[b] == 0) order[size++] = b;  // viz: free
        if (size < n) return new int[] {-1, -1};
        return new int[] {reach(before, x) + 1, n - reach(after, x)};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), x = in.nextInt();
        int[][] rules = new int[m][2];
        for (int i = 0; i < m; i++) {
            rules[i][0] = in.nextInt();
            rules[i][1] = in.nextInt();
        }
        int[] answer = turnRange(n, rules, x);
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
