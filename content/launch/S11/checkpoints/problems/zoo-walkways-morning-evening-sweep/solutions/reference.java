import java.io.*;
import java.util.*;

public class Main {
    // roads[i] = {a, b} is a walkway. Return the string of shifts, or "-1".
    static String splitShifts(int n, int[][] roads) {
        int m = roads.length;
        int[] degree = new int[n + 1];
        for (int[] r : roads) {
            degree[r[0]]++;
            degree[r[1]]++;
        }
        int[] head = new int[n + 1], next = new int[4 * m + 2 * n], to = new int[4 * m + 2 * n], id = new int[4 * m + 2 * n];
        Arrays.fill(head, -1);
        int size = 0, total = m;
        for (int i = 0; i < m; i++) {
            for (int side = 0; side < 2; side++) {
                int a = roads[i][side], b = roads[i][1 - side];
                to[size] = b;
                id[size] = i;
                next[size] = head[a];
                head[a] = size++;
            }
        }
        for (int v = 1; v <= n; v++)
            if (degree[v] % 2 == 1) {
                to[size] = 0;
                id[size] = total;
                next[size] = head[v];
                head[v] = size++;
                to[size] = v;
                id[size] = total++;
                next[size] = head[0];
                head[0] = size++;
            }
        boolean[] used = new boolean[total];
        char[] shift = new char[total];
        Arrays.fill(shift, 'M');
        int[] starts = new int[2 * n + 1];
        int count = 1;
        for (int v = 1; v <= n; v++)
            if (degree[v] >= 4) starts[count++] = v;
        for (int v = 1; v <= n; v++) starts[count++] = v;
        int[] stack = new int[total + 1], came = new int[total + 1], tour = new int[total];
        for (int s = 0; s < count; s++) {
            int start = starts[s], top = 0, length = 0;
            stack[0] = start;
            came[0] = -1;
            while (top >= 0) {
                int v = stack[top];
                while (head[v] >= 0 && used[id[head[v]]]) head[v] = next[head[v]];
                if (head[v] >= 0) {
                    int k = head[v];
                    head[v] = next[k];
                    used[id[k]] = true;
                    stack[++top] = to[k];
                    came[top] = id[k];
                } else {
                    if (came[top] >= 0) tour[length++] = came[top];  // viz: tour
                    top--;
                }
            }
            if (start >= 1 && degree[start] == 2 && length % 2 == 1) return "-1";
            for (int k = 0; k < length; k++) {
                shift[tour[k]] = k % 2 == 0 ? 'M' : 'E';  // viz: paint
            }
        }
        return new String(shift, 0, m);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] roads = new int[m][2];
        for (int[] r : roads) {
            r[0] = in.nextInt();
            r[1] = in.nextInt();
        }
        System.out.println(splitShifts(n, roads));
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
