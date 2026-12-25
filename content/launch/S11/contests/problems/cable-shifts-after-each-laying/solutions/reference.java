import java.io.*;
import java.util.*;

public class Main {
    static int rootOf(int[] parent, int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }

    static int[] shiftGaps(int n, int[][] cables) {
        int[] parent = new int[n + 1], degree = new int[n + 1], odd = new int[n + 1], parity = new int[n + 1];
        for (int i = 0; i <= n; i++) parent[i] = i;
        int oddBoxes = 0, stuck = 0;
        int[] answers = new int[cables.length];
        for (int i = 0; i < cables.length; i++) {
            int a = rootOf(parent, cables[i][0]), b = rootOf(parent, cables[i][1]);
            if (odd[a] == 0 && parity[a] == 1) stuck--;
            if (a != b) {
                if (odd[b] == 0 && parity[b] == 1) stuck--;
                parent[b] = a;
                odd[a] += odd[b];
                parity[a] ^= parity[b];
            }
            for (int box : cables[i]) {
                int change = ++degree[box] % 2 == 1 ? 1 : -1;
                odd[a] += change;
                oddBoxes += change;
            }
            parity[a] ^= 1;
            if (odd[a] == 0 && parity[a] == 1) stuck++;
            answers[i] = oddBoxes + 2 * stuck;  // viz: cable
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] cables = new int[m][2];
        for (int i = 0; i < m; i++) {
            cables[i][0] = in.nextInt();
            cables[i][1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int x : shiftGaps(n, cables)) out.append(x).append(' ');
        System.out.println(out.toString().trim());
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
