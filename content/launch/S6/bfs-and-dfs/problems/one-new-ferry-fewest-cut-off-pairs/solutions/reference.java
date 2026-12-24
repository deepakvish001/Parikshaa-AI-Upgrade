import java.io.*;
import java.util.*;

public class Main {
    // Return the fewest cut off pairs after adding at most one ferry.
    static long cutOffPairs(int n, int[] u, int[] v) {
        List<List<Integer>> ferry = new ArrayList<>();
        for (int i = 0; i <= n; i++) ferry.add(new ArrayList<>());
        for (int i = 0; i < u.length; i++) {
            ferry.get(u[i]).add(v[i]);
            ferry.get(v[i]).add(u[i]);
        }
        boolean[] seen = new boolean[n + 1];
        int[] todo = new int[n + 1];
        int[] sizes = new int[n];
        int groups = 0;
        for (int start = 1; start <= n; start++) {
            if (seen[start]) continue;
            seen[start] = true;
            int top = 0, members = 0;
            todo[top++] = start;
            while (top > 0) {
                int x = todo[--top];  // viz: visit
                members++;
                for (int y : ferry.get(x))
                    if (!seen[y]) {
                        seen[y] = true;
                        todo[top++] = y;
                    }
            }
            sizes[groups++] = members;
        }
        Arrays.sort(sizes, 0, groups);
        if (groups > 1) {
            sizes[groups - 1] += sizes[groups - 2];
            sizes[groups - 2] = 0;
        }
        long answer = (long) n * (n - 1) / 2;
        for (int i = 0; i < groups; i++) answer -= (long) sizes[i] * (sizes[i] - 1) / 2;
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] u = new int[m], v = new int[m];
        for (int i = 0; i < m; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
        }
        System.out.println(cutOffPairs(n, u, v));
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
