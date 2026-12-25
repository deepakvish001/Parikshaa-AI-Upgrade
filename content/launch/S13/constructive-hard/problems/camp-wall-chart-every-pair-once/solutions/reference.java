import java.io.*;
import java.util.*;

public class Main {
    // Return m arrays: the players on seats 1..m+1 for each day.
    static int[][] campSheets(int m, int[][] lines) {
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i <= m + 1; i++) adj.add(new ArrayList<>());
        for (int[] e : lines) {
            adj.get(e[0]).add(e[1]);
            adj.get(e[1]).add(e[0]);
        }
        int[] side = new int[m + 2], label = new int[m + 2];
        Arrays.fill(side, -1);
        side[1] = 0;
        List<Integer> todo = new ArrayList<>(List.of(1));
        for (int i = 0; i < todo.size(); i++) {
            for (int u : adj.get(todo.get(i))) {
                if (side[u] < 0) {
                    side[u] = 1 - side[todo.get(i)];
                    todo.add(u);
                }
            }
        }
        int start = 1;
        for (int v = 1; v <= m + 1; v++) {
            int inner = 0;
            for (int u : adj.get(v)) if (adj.get(u).size() > 1) inner++;
            if (adj.get(v).size() > 1 && inner < 2) start = v;
        }
        List<Integer> order = new ArrayList<>(List.of(start));
        int v = start, before = 0;
        while (v != 0 && m > 1) {
            int then = 0;
            for (int u : adj.get(v)) {
                if (adj.get(u).size() == 1) order.add(u);
                else if (u != before) then = u;
            }
            if (then != 0) order.add(then);
            before = v;
            v = then;
        }
        if (m == 1) order.add(2);
        int[] used = new int[2];
        for (int seat : order) {
            label[seat] = used[side[seat]]++;  // viz: label
        }
        int[][] sheets = new int[m][m + 1];
        for (int day = 0; day < m; day++) {
            for (int s = 1; s <= m + 1; s++) sheets[day][s - 1] = (label[s] + (side[s] == 1 ? m - day : day)) % m + 1;
        }
        return sheets;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        int[][] lines = new int[m][2];
        for (int[] e : lines) {
            e[0] = in.nextInt();
            e[1] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (int[] sheet : campSheets(m, lines)) {
            for (int i = 0; i < sheet.length; i++) sb.append(sheet[i]).append(i + 1 < sheet.length ? ' ' : '\n');
        }
        System.out.print(sb);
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
