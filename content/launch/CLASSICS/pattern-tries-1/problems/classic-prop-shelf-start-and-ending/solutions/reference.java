import java.io.*;
import java.util.*;

public class Main {
    static class PropShelf {
        private int[] child;
        private int[] last;
        private int used = 1;

        private void add(String word, int index) {
            for (int cut = 0; cut <= word.length(); cut++) {
                String key = word.substring(cut) + "{" + word;
                int node = 0;
                for (int i = 0; i < key.length(); i++) {
                    int slot = node * 27 + key.charAt(i) - 'a';
                    if (child[slot] == 0) child[slot] = used++;
                    node = child[slot];
                    last[node] = index;
                }
            }
        }

        PropShelf(String[] words) {
            int total = 1;
            for (String w : words) {
                int len = w.length();
                total += (len + 1) * (len + 1) + len * (len + 1) / 2;
            }
            child = new int[total * 27];
            last = new int[total];
            for (int index = 0; index < words.length; index++) {
                add(words[index], index);  // viz: word
            }
        }

        int latest(String start, String ending) {
            String key = ending + "{" + start;
            int node = 0;
            for (int i = 0; i < key.length(); i++) {
                node = child[node * 27 + key.charAt(i) - 'a'];
                if (node == 0) break;
            }
            int found = node > 0 ? last[node] : -1;  // viz: ask
            return found;
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        String[] words = new String[n];
        for (int i = 0; i < n; i++) words[i] = in.next();
        PropShelf shelf = new PropShelf(words);
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String start = in.next();
            String ending = in.next();
            out.append(shelf.latest(start, ending)).append('\n');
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
