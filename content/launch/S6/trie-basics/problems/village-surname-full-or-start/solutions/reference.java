import java.io.*;
import java.util.*;

public class Main {
    static List<String> answerRegister(String[] kinds, String[] words) {
        int total = 1;
        for (String s : words) total += s.length();
        int[][] nxt = new int[total][26];
        boolean[] end = new boolean[total];
        int used = 1;
        List<String> answers = new ArrayList<>();
        for (int i = 0; i < words.length; i++) {
            boolean ask = kinds[i].equals("ask");
            int node = 0;
            for (int j = 0; j < words[i].length(); j++) {
                int c = words[i].charAt(j) - 'a';
                if (nxt[node][c] == 0) {
                    if (ask) {
                        node = -1;
                        break;
                    }
                    nxt[node][c] = used++;
                }
                node = nxt[node][c];
            }
            if (!ask) {
                end[node] = true;
            } else {
                answers.add(node < 0 ? "NONE" : end[node] ? "FULL" : "START");  // viz: ask
            }
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        String[] kinds = new String[q];
        String[] words = new String[q];
        for (int i = 0; i < q; i++) {
            kinds[i] = in.next();
            words[i] = in.next();
        }
        StringBuilder out = new StringBuilder();
        for (String s : answerRegister(kinds, words)) out.append(s).append('\n');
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
