import java.io.*;
import java.util.*;

public class Main {
    // Return null for no loop, else the good road numbers in increasing order.
    static List<Integer> roadsToClose(int n, int[][] roads) {
        int m = roads.length;
        int[] head = new int[n + 1], next = new int[m + 1], count = new int[n + 1];
        for (int e = 1; e <= m; e++) {
            next[e] = head[roads[e - 1][0]];
            head[roads[e - 1][0]] = e;
            count[roads[e - 1][1]]++;
        }
        int[] state = new int[n + 1], came = new int[n + 1], stack = new int[n + 1], at = head.clone();
        List<Integer> loop = new ArrayList<>();
        for (int s = 1; s <= n && loop.isEmpty(); s++) {
            if (state[s] != 0) continue;
            state[s] = 1;
            int top = 0;
            stack[top++] = s;
            while (top > 0 && loop.isEmpty()) {
                int a = stack[top - 1], e = at[a];
                if (e == 0) {
                    state[a] = 2;
                    top--;
                    continue;
                }
                at[a] = next[e];
                int b = roads[e - 1][1];
                if (state[b] == 0) {
                    state[b] = 1;
                    came[b] = e;
                    stack[top++] = b;
                } else if (state[b] == 1) {
                    loop.add(e);
                    while (a != b) {
                        loop.add(came[a]);
                        a = roads[came[a] - 1][0];
                    }
                }
            }
        }
        if (loop.isEmpty()) return null;
        List<Integer> good = new ArrayList<>();
        int[] into = new int[n + 1], order = new int[n];
        for (int closed : loop) {
            System.arraycopy(count, 0, into, 0, n + 1);
            into[roads[closed - 1][1]]--;  // viz: close
            int size = 0;
            for (int t = 1; t <= n; t++)
                if (into[t] == 0) order[size++] = t;
            for (int k = 0; k < size; k++)
                for (int e = head[order[k]]; e > 0; e = next[e]) {
                    int b = roads[e - 1][1];
                    if (e != closed && --into[b] == 0) order[size++] = b;
                }
            if (size == n) good.add(closed);  // viz: good
        }
        Collections.sort(good);
        return good;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] roads = new int[m][2];
        for (int i = 0; i < m; i++) {
            roads[i][0] = in.nextInt();
            roads[i][1] = in.nextInt();
        }
        List<Integer> good = roadsToClose(n, roads);
        if (good == null) {
            System.out.println(-1);
        } else {
            StringBuilder out = new StringBuilder().append(good.size());
            for (int e : good) out.append(' ').append(e);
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
