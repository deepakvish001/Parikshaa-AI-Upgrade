import java.io.*;
import java.util.*;

public class Main {
    // The ferry u[i] -> v[i] is cancelled. Return {D, islands at D, islands not reached}.
    static int[] farthestIslands(int n, int[] u, int[] v, int s) {
        List<List<Integer>> off = new ArrayList<>();
        for (int i = 0; i <= n; i++) off.add(new ArrayList<>());
        for (int i = 0; i < u.length; i++) off.get(u[i]).add(v[i]);
        int[] rides = new int[n + 1];
        int[] mark = new int[n + 1];
        int[] waiting = new int[n];
        int[] order = new int[n + 1];
        int count = 0;
        for (int c = 1; c <= n; c++)
            if (c != s) waiting[count++] = c;
        order[0] = s;
        int size = 1;
        for (int head = 0; head < size; head++) {
            int x = order[head];
            for (int y : off.get(x)) mark[y] = x;
            int left = 0;
            for (int i = 0; i < count; i++) {
                int y = waiting[i];
                if (mark[y] == x) {
                    waiting[left++] = y;
                } else {
                    rides[y] = rides[x] + 1;
                    order[size++] = y;
                }
            }
            count = left;  // viz: visit
        }
        int top = rides[order[size - 1]], atTop = 0;
        for (int i = 0; i < size; i++)
            if (rides[order[i]] == top) atTop++;
        return new int[] {top, atTop, n - size};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), s = in.nextInt();
        int[] u = new int[m], v = new int[m];
        for (int i = 0; i < m; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
        }
        int[] answer = farthestIslands(n, u, v, s);
        System.out.println(answer[0] + " " + answer[1] + " " + answer[2]);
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
