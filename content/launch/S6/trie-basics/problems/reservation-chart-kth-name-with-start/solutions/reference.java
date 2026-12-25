import java.io.*;
import java.util.*;

public class Main {
    static List<String> chartNames(String[] kinds, String[] words, int[] ks) {
        int size = 1;
        for (String s : words) size += s.length();
        int[][] nxt = new int[size][26];
        int[] below = new int[size];
        int[] here = new int[size];
        int used = 1;
        List<String> found = new ArrayList<>();
        for (int i = 0; i < words.length; i++) {
            int node = 0;
            if (kinds[i].equals("add")) {
                for (int j = 0; j < words[i].length(); j++) {
                    int c = words[i].charAt(j) - 'a';
                    if (nxt[node][c] == 0) nxt[node][c] = used++;
                    node = nxt[node][c];
                    below[node]++;
                }
                here[node]++;
                continue;
            }
            for (int j = 0; j < words[i].length(); j++) {
                node = nxt[node][words[i].charAt(j) - 'a'];
                if (node == 0) break;
            }
            int k = ks[i];
            String name = "-";
            if (node != 0 && k <= below[node]) {
                StringBuilder sb = new StringBuilder(words[i]);
                while (k > here[node]) {
                    k -= here[node];
                    for (int c = 0; c < 26; c++) {
                        int child = nxt[node][c];
                        if (child == 0) continue;
                        if (k <= below[child]) {
                            sb.append((char) ('a' + c));
                            node = child;
                            break;
                        }
                        k -= below[child];
                    }
                }
                name = sb.toString();
            }
            found.add(name);  // viz: ask
        }
        return found;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        String[] kinds = new String[q];
        String[] words = new String[q];
        int[] ks = new int[q];
        for (int i = 0; i < q; i++) {
            kinds[i] = in.next();
            words[i] = in.next();
            if (kinds[i].equals("ask")) ks[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (String s : chartNames(kinds, words, ks)) out.append(s).append('\n');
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
