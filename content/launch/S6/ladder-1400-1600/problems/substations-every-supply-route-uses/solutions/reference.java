import java.io.*;
import java.util.*;

public class Main {
    static boolean[] reach(int start, List<Integer>[] near) {
        boolean[] seen = new boolean[near.length];
        seen[start] = true;
        int[] todo = new int[near.length];
        todo[0] = start;
        int size = 1;
        for (int k = 0; k < size; k++)
            for (int b : near[todo[k]])
                if (!seen[b]) {
                    seen[b] = true;
                    todo[size++] = b;
                }
        return seen;
    }

    // Return null for no route, else the critical substations in order.
    @SuppressWarnings("unchecked")
    static List<Integer> mustPass(int n, int[][] lines) {
        List<Integer>[] after = new List[n + 1], before = new List[n + 1];
        for (int i = 0; i <= n; i++) {
            after[i] = new ArrayList<>();
            before[i] = new ArrayList<>();
        }
        int[] waiting = new int[n + 1], order = new int[n];
        for (int[] line : lines) {
            after[line[0]].add(line[1]);
            before[line[1]].add(line[0]);
            waiting[line[1]]++;
        }
        int size = 0;
        for (int i = 1; i <= n; i++)
            if (waiting[i] == 0) order[size++] = i;
        for (int k = 0; k < size; k++)
            for (int b : after[order[k]])
                if (--waiting[b] == 0) order[size++] = b;
        boolean[] from = reach(1, after), to = reach(n, before);
        if (!from[n]) return null;
        int[] route = new int[n], place = new int[n + 1];
        Arrays.fill(place, -1);
        int length = 0;
        for (int k = 0; k < size; k++) {
            int v = order[k];
            if (from[v] && to[v]) {
                place[v] = length;
                route[length++] = v;
            }
        }
        List<Integer> critical = new ArrayList<>();
        int far = 0;
        for (int i = 0; i < length; i++) {
            int v = route[i];
            if (far <= i && v != 1 && v != n) critical.add(v);  // viz: keep
            for (int b : after[v])
                if (place[b] > far) far = place[b];  // viz: far
        }
        return critical;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] lines = new int[m][2];
        for (int i = 0; i < m; i++) {
            lines[i][0] = in.nextInt();
            lines[i][1] = in.nextInt();
        }
        List<Integer> critical = mustPass(n, lines);
        if (critical == null) {
            System.out.println(-1);
        } else {
            StringBuilder out = new StringBuilder().append(critical.size());
            for (int v : critical) out.append(' ').append(v);
            System.out.println(out);
        }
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
