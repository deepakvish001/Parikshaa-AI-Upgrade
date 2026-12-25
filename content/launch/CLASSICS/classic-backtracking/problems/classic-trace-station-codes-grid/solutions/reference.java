import java.io.*;
import java.util.*;

public class Main {
    static int[][] kid = new int[27005][26];
    static int[] at = new int[27005], kids = new int[27005];
    static char[][] board;
    static boolean[] hit;

    static void walk(int i, int j, int parent) {
        char ch = board[i][j];
        if (ch == '#') return;
        int node = kid[parent][ch - 'A'];
        if (node == 0) return;
        if (at[node] >= 0) {
            hit[at[node]] = true;
            at[node] = -1;
        }
        board[i][j] = '#';  // viz: enter
        if (i > 0) walk(i - 1, j, node);
        if (i + 1 < board.length) walk(i + 1, j, node);
        if (j > 0) walk(i, j - 1, node);
        if (j + 1 < board[0].length) walk(i, j + 1, node);
        board[i][j] = ch;
        if (at[node] < 0 && kids[node] == 0) {
            kid[parent][ch - 'A'] = 0;
            kids[parent]--;
        }
    }
    // Return the codes of words that can be traced in grid, in list order.
    static List<String> tracedCodes(String[] grid, String[] words) {
        board = new char[grid.length][];
        for (int i = 0; i < grid.length; i++) board[i] = grid[i].toCharArray();
        hit = new boolean[words.length];
        Arrays.fill(at, -1);
        int total = 1;
        for (int w = 0; w < words.length; w++) {
            int node = 0;
            for (char ch : words[w].toCharArray()) {
                if (kid[node][ch - 'A'] == 0) {
                    kid[node][ch - 'A'] = total++;
                    kids[node]++;
                }
                node = kid[node][ch - 'A'];
            }
            at[node] = w;
        }
        for (int i = 0; i < board.length; i++)
            for (int j = 0; j < board[0].length; j++) walk(i, j, 0);
        List<String> out = new ArrayList<>();
        for (int w = 0; w < words.length; w++) if (hit[w]) out.add(words[w]);
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int r = in.nextInt();
        in.nextInt();
        String[] grid = new String[r];
        for (int i = 0; i < r; i++) grid[i] = in.next();
        String[] words = new String[in.nextInt()];
        for (int i = 0; i < words.length; i++) words[i] = in.next();
        List<String> answer = tracedCodes(grid, words);
        StringBuilder out = new StringBuilder();
        out.append(answer.size()).append('\n');
        for (String word : answer) out.append(word).append('\n');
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
