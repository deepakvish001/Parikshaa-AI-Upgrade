import java.io.*;
import java.util.*;

public class Main {
    // Each stroke is {start, end, colour}. Return the pieces {left, right, sum}.
    static List<long[]> paintPieces(int[][] strokes) {
        TreeMap<Integer, Long> change = new TreeMap<>();
        for (int[] s : strokes) {
            change.merge(s[0], (long) s[2], Long::sum);
            change.merge(s[1], -(long) s[2], Long::sum);
        }
        List<long[]> out = new ArrayList<>();
        long total = 0;
        int last = 0;
        for (Map.Entry<Integer, Long> e : change.entrySet()) {
            int point = e.getKey();
            if (total > 0) out.add(new long[] {last, point, total});
            total += e.getValue();  // viz: sweep
            last = point;
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[][] strokes = new int[n][3];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < 3; j++) strokes[i][j] = in.nextInt();
        List<long[]> pieces = paintPieces(strokes);
        StringBuilder sb = new StringBuilder();
        sb.append(pieces.size()).append('\n');
        for (long[] p : pieces) sb.append(p[0]).append(' ').append(p[1]).append(' ').append(p[2]).append('\n');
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
