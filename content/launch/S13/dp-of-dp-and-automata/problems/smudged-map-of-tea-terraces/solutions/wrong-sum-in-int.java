import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    static final int FAR = 1000;
    static int m;
    static HashMap<String, Integer> number = new HashMap<>();
    static ArrayList<int[][]> tables = new ArrayList<>();
    static ArrayList<int[]> known = new ArrayList<>();

    static int idOf(int[][] t) {
        char[] key = new char[m * m];
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < m; j++) key[i * m + j] = (char) t[i][j];
        }
        String word = new String(key);
        Integer id = number.get(word);
        if (id != null) return id;
        number.put(word, tables.size());
        tables.add(t);
        int[] none = new int[1 << m];
        Arrays.fill(none, -1);
        known.add(none);
        return tables.size() - 1;
    }

    // t[i][j] is the walk from row i to row j inside the columns read so far
    static int[][] addColumn(int[][] t, int mask) {
        int[][] f = new int[m][m];
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < m; j++) {
                f[i][j] = FAR;
                if ((mask >> i & 1) == 0 || (mask >> j & 1) == 0) continue;
                f[i][j] = i == j ? 0 : Math.abs(i - j) == 1 ? 1 : Math.min(FAR, t[i][j] + 2);
            }
        }
        for (int z = 0; z < m; z++) {
            for (int i = 0; i < m; i++) {
                for (int j = 0; j < m; j++) f[i][j] = Math.min(f[i][j], f[i][z] + f[z][j]);
            }
        }
        return f;
    }

    static long[] smudgedMaps(int rows, int n, String[] grid) {
        m = rows;
        int[][] nothing = new int[m][m];
        for (int[] line : nothing) Arrays.fill(line, FAR);
        idOf(nothing);
        long[] ways = {1};
        for (int c = n - 1; c >= 0; c--) {
            int must = 0, may = 0;
            for (int r = 0; r < m; r++) {
                if (grid[r].charAt(c) == '.') must |= 1 << r;
                if (grid[r].charAt(c) != '#') may |= 1 << r;
            }
            long[] after = new long[tables.size()];
            for (int s = 0; s < ways.length; s++) {
                if (ways[s] == 0) continue;
                for (int mask = 0; mask < 1 << m; mask++) {
                    if ((mask & must) != must || (mask & may) != mask) continue;
                    int[] steps = known.get(s);
                    if (steps[mask] < 0) steps[mask] = idOf(addColumn(tables.get(s), mask));
                    int to = steps[mask];
                    if (to >= after.length) after = Arrays.copyOf(after, 2 * tables.size());
                    after[to] = (after[to] + ways[s]) % MOD;
                }
            }
            ways = Arrays.copyOf(after, tables.size());  // viz: column
        }

        long good = 0, total = 0;
        for (int s = 0; s < ways.length; s++) {
            int length = tables.get(s)[0][m - 1];
            if (ways[s] != 0 && length < FAR) {
                good = (good + ways[s]) % MOD;
                total = (total + (int) ways[s] * length) % MOD;
            }
        }
        return new long[] {good, total};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int rows = in.nextInt();
        int n = in.nextInt();
        String[] grid = new String[rows];
        for (int r = 0; r < rows; r++) grid[r] = in.next();
        long[] answer = smudgedMaps(rows, n, grid);
        System.out.println(answer[0] + " " + answer[1]);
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
