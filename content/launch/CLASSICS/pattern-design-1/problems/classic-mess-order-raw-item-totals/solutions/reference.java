import java.io.*;
import java.util.*;

public class Main {
    // a, b: cells {row, column, value}. Return the non-zero cells of C, sorted.
    static List<long[]> multiply(int r, int m, int c, int[][] a, int[][] b) {
        Map<Integer, List<int[]>> bRows = new HashMap<>();
        for (int[] x : b) bRows.computeIfAbsent(x[0], key -> new ArrayList<>()).add(x);
        TreeMap<Integer, List<int[]>> aRows = new TreeMap<>();
        for (int[] x : a) aRows.computeIfAbsent(x[0], key -> new ArrayList<>()).add(x);
        long[] acc = new long[c + 1];
        boolean[] seen = new boolean[c + 1];
        int[] touched = new int[c + 1];
        List<long[]> result = new ArrayList<>();
        for (Map.Entry<Integer, List<int[]>> row : aRows.entrySet()) {
            int count = 0;
            for (int[] left : row.getValue()) {
                List<int[]> partners = bRows.get(left[1]);
                if (partners == null) continue;
                for (int[] right : partners) {
                    int j = right[1];
                    if (!seen[j]) {
                        seen[j] = true;
                        touched[count++] = j;
                    }
                    acc[j] += (long) left[2] * right[2];  // viz: add
                }
            }
            Arrays.sort(touched, 0, count);
            for (int t = 0; t < count; t++) {
                int j = touched[t];
                if (acc[j] != 0) result.add(new long[] {row.getKey(), j, acc[j]});
                acc[j] = 0;
                seen[j] = false;
            }
        }
        return result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int r = in.nextInt(), m = in.nextInt(), c = in.nextInt(), p = in.nextInt(), q = in.nextInt();
        int[][] a = new int[p][3], b = new int[q][3];
        for (int[] x : a) for (int t = 0; t < 3; t++) x[t] = in.nextInt();
        for (int[] x : b) for (int t = 0; t < 3; t++) x[t] = in.nextInt();
        List<long[]> result = multiply(r, m, c, a, b);
        StringBuilder out = new StringBuilder();
        out.append(result.size()).append('\n');
        for (long[] x : result) out.append(x[0]).append(' ').append(x[1]).append(' ').append(x[2]).append('\n');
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
