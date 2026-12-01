import java.io.*;
import java.util.*;

public class Main {
    static int[][] cols;          // cols[c]: the addend letters (0..25) in column c, counted from the right
    static int[] resultCol;       // resultCol[c]: the result letter in column c
    static int[] val = new int[26];  // digit of each letter, -1 while unknown
    static boolean[] used = new boolean[10], lead = new boolean[26];
    static int[] letters;         // the letters of the puzzle in alphabetical order
    static long cnt;
    static String best;

    static void solveColumn(int col, int k, int colSum, int carry) {
        // Base case: every column is done. The sum is right only if no carry is left over.
        if (col == resultCol.length) {
            if (carry == 0) {
                cnt++;
                StringBuilder sb = new StringBuilder();
                for (int ch : letters) sb.append((char) ('0' + val[ch]));
                String digits = sb.toString();
                if (best == null || digits.compareTo(best) < 0) best = digits;  // viz: found
            }
            return;
        }
        int[] cells = cols[col];
        int r = resultCol[col];
        if (k < cells.length) {
            int ch = cells[k];
            if (val[ch] >= 0) {
                // This letter already has a digit: just add it.
                solveColumn(col, k + 1, colSum + val[ch], carry);
                return;
            }
            // Forced digit: ch is the last unknown letter of this column and the result digit is known.
            boolean forced = val[r] >= 0;
            int laterSum = 0;
            for (int q = k + 1; q < cells.length && forced; q++) {
                if (cells[q] == ch || val[cells[q]] < 0) forced = false;
                else laterSum += val[cells[q]];
            }
            int from = 0, to = 9;
            if (forced) from = to = (((val[r] - colSum - carry - laterSum) % 10) + 10) % 10;
            for (int d = from; d <= to; d++) {
                // Rules first: a digit used by another letter, or a leading zero, is never tried.
                if (used[d] || (d == 0 && lead[ch])) continue;
                used[d] = true;  // choose
                val[ch] = d;
                solveColumn(col, k + 1, colSum + d, carry);
                used[d] = false;  // unchoose
                val[ch] = -1;
            }
            return;
        }
        // All letters of this column are known: the result letter must be (colSum + carry) % 10.
        int total = colSum + carry;
        int d = total % 10;
        if (val[r] >= 0) {
            if (val[r] == d) solveColumn(col + 1, 0, 0, total / 10);  // viz: next
            return;
        }
        if (used[d] || (d == 0 && lead[r])) return;
        used[d] = true;
        val[r] = d;
        solveColumn(col + 1, 0, 0, total / 10);  // viz: next
        used[d] = false;
        val[r] = -1;
    }

    // Returns the number of solutions; best gets the smallest digit string (letters in alphabetical order).
    static long solvePuzzle(String puzzle) {
        int eq = puzzle.indexOf('=');
        String result = puzzle.substring(eq + 1);
        String[] words = puzzle.substring(0, eq).split("\\+");
        cnt = 0;
        best = null;
        int longest = 0;
        for (String w : words) longest = Math.max(longest, w.length());
        // The result is at least as long as the longest addend, and at most one digit longer.
        if (longest > result.length() || result.length() > longest + 1) return 0;
        boolean[] seen = new boolean[26];
        for (char ch : puzzle.toCharArray())
            if (ch >= 'A' && ch <= 'Z') seen[ch - 'A'] = true;
        int n = 0;
        for (boolean s : seen) if (s) n++;
        letters = new int[n];
        n = 0;
        for (int c = 0; c < 26; c++) {
            if (seen[c]) letters[n++] = c;
            val[c] = -1;
            lead[c] = false;
        }
        for (String w : words) if (w.length() > 1) lead[w.charAt(0) - 'A'] = true;
        if (result.length() > 1) lead[result.charAt(0) - 'A'] = true;
        int L = result.length();
        cols = new int[L][];
        resultCol = new int[L];
        for (int c = 0; c < L; c++) {
            List<Integer> cells = new ArrayList<>();
            for (String w : words)
                if (c < w.length()) cells.add(w.charAt(w.length() - 1 - c) - 'A');
            cols[c] = cells.stream().mapToInt(Integer::intValue).toArray();
            resultCol[c] = result.charAt(L - 1 - c) - 'A';
        }
        Arrays.fill(used, false);
        solveColumn(0, 0, 0, 0);
        return cnt;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String puzzle = in.next();
            long c = solvePuzzle(puzzle);
            out.append(c).append('\n');
            if (c > 0) {
                StringBuilder line = new StringBuilder();
                for (char ch : puzzle.toCharArray()) {
                    if (ch >= 'A' && ch <= 'Z') {
                        int pos = 0;
                        while (letters[pos] != ch - 'A') pos++;
                        line.append(best.charAt(pos));
                    } else {
                        line.append(ch);
                    }
                }
                out.append(line).append('\n');
            }
        }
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
