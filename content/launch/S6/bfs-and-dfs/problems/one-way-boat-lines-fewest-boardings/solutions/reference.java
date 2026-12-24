import java.io.*;
import java.util.*;

public class Main {
    // lines[i] is the list of islands of line i in sailing order. Return the fewest boardings or -1.
    static int fewestBoats(int n, int[][] lines) {
        List<List<int[]>> stops = new ArrayList<>();
        for (int i = 0; i <= n; i++) stops.add(new ArrayList<>());
        int[] limit = new int[lines.length];
        for (int i = 0; i < lines.length; i++) {
            limit[i] = lines[i].length;
            for (int p = 0; p < lines[i].length; p++) stops.get(lines[i][p]).add(new int[] {i, p});
        }
        int[] boards = new int[n + 1];
        Arrays.fill(boards, -1);
        boards[1] = 0;
        int[] order = new int[n + 1];
        order[0] = 1;
        int size = 1;
        for (int head = 0; head < size; head++) {
            int x = order[head];
            for (int[] stop : stops.get(x)) {  // viz: board
                int i = stop[0], p = stop[1];
                for (int q = p + 1; q < limit[i]; q++) {
                    int y = lines[i][q];
                    if (boards[y] < 0) {
                        boards[y] = boards[x] + 1;
                        order[size++] = y;
                    }
                }
                limit[i] = Math.min(limit[i], p);
            }
        }
        return boards[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), count = in.nextInt();
        int[][] lines = new int[count][];
        for (int i = 0; i < count; i++) {
            lines[i] = new int[in.nextInt()];
            for (int p = 0; p < lines[i].length; p++) lines[i][p] = in.nextInt();
        }
        System.out.println(fewestBoats(n, lines));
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
