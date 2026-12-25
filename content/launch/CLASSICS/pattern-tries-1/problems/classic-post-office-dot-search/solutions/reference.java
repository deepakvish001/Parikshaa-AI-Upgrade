import java.io.*;
import java.util.*;

public class Main {
    static class NameBook {
        private int[] child = new int[26 * 1024];
        private boolean[] isEnd = new boolean[1024];
        private int used = 1;

        void add(String word) {
            int node = 0;
            for (int i = 0; i < word.length(); i++) {
                int at = node * 26 + word.charAt(i) - 'a';
                if (child[at] == 0) {
                    if (used == isEnd.length) {
                        isEnd = java.util.Arrays.copyOf(isEnd, used * 2);
                        child = java.util.Arrays.copyOf(child, used * 52);
                    }
                    child[at] = used++;
                }
                node = child[at];
            }
            isEnd[node] = true;
        }

        boolean has(String pattern) {
            return walk(0, pattern, 0);
        }

        private boolean walk(int node, String pattern, int i) {
            if (i == pattern.length()) return isEnd[node];
            char ch = pattern.charAt(i);
            if (ch != '.') {
                int next = child[node * 26 + ch - 'a'];
                return next != 0 && walk(next, pattern, i + 1);  // viz: letter
            }
            for (int c = 0; c < 26; c++) {
                int next = child[node * 26 + c];
                if (next != 0 && walk(next, pattern, i + 1)) return true;
            }
            return false;
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        NameBook book = new NameBook();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            String text = in.next();
            if (op.equals("add")) book.add(text);
            else out.append(book.has(text) ? "yes" : "no").append('\n');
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
