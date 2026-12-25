import java.io.*;
import java.util.*;

public class Main {
    static final int TOP = 100001;
    // Return {urgency, count} for each question, in order.
    static int[][] urgentFiles(int[][] entries) {
        List<int[]> files = new ArrayList<>();
        List<int[]> asks = new ArrayList<>();
        for (int[] e : entries) {
            if (e[0] == 1) files.add(new int[] {e[1], e[2], e[3], asks.size(), -1});  // viz: put
            else if (e[0] == 2) files.get(e[1] - 1)[4] = asks.size();  // viz: take
            else asks.add(new int[] {e[1], e[2]});  // viz: ask
        }
        int m = asks.size(), size = 1;
        while (size < m) size *= 2;
        List<List<int[]>> atFiles = new ArrayList<>();
        List<List<Integer>> atAsks = new ArrayList<>();
        for (int i = 0; i < 2 * size; i++) {
            atFiles.add(new ArrayList<>());
            atAsks.add(new ArrayList<>());
        }
        files.sort((x, y) -> Integer.compare(x[0], y[0]));
        for (int[] f : files) {
            int left = f[3] + size, right = (f[4] < 0 ? m : f[4]) + size;
            for (; left < right; left >>= 1, right >>= 1) {
                if ((left & 1) == 1) atFiles.get(left++).add(f);
                if ((right & 1) == 1) atFiles.get(--right).add(f);
            }
        }
        List<Integer> order = new ArrayList<>();
        for (int i = 0; i < m; i++) order.add(i);
        order.sort((i, j) -> Integer.compare(asks.get(i)[0], asks.get(j)[0]));
        for (int i : order)
            for (int node = i + size; node > 0; node >>= 1)
                if (!atFiles.get(node).isEmpty()) atAsks.get(node).add(i);
        int[][] answer = new int[m][2];
        int[] high = new int[TOP], times = new int[TOP], touched = new int[TOP * 2];
        for (int node = 1; node < 2 * size; node++) {
            if (atAsks.get(node).isEmpty()) continue;
            List<int[]> group = atFiles.get(node);
            int p = 0, used = 0;
            for (int i : atAsks.get(node)) {
                int claim = asks.get(i)[0];
                while (p < group.size() && group.get(p)[0] <= claim) {
                    int w = group.get(p)[2];
                    for (int x = TOP - group.get(p)[1]; x < TOP; x += x & -x) {
                        if (w > high[x]) {
                            if (high[x] == 0) touched[used++] = x;
                            high[x] = w;
                            times[x] = 1;
                        } else if (w == high[x]) times[x]++;
                    }
                    p++;
                }
                int u = answer[i][0], c = answer[i][1];
                for (int x = TOP - asks.get(i)[1]; x > 0; x &= x - 1) {
                    if (high[x] > u) {
                        u = high[x];
                        c = times[x];
                    } else if (high[x] == u) c += times[x];
                }
                answer[i][0] = u;
                answer[i][1] = c;
            }
            for (int k = 0; k < used; k++) {
                high[touched[k]] = 0;
                times[touched[k]] = 0;
            }
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        int[][] entries = new int[q][4];
        for (int[] e : entries) {
            e[0] = in.nextInt();
            int need = e[0] == 1 ? 3 : e[0] == 2 ? 1 : 2;
            for (int j = 1; j <= need; j++) e[j] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int[] pair : urgentFiles(entries)) out.append(pair[0]).append(' ').append(pair[1]).append('\n');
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
