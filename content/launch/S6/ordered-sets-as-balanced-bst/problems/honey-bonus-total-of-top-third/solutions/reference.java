import java.io.*;
import java.util.*;

public class Main {
    static TreeMap<Integer, Integer> top = new TreeMap<>(), rest = new TreeMap<>();
    static int inTop = 0, inRest = 0;
    static long total = 0;

    static void change(TreeMap<Integer, Integer> map, int key, int step) {
        if (map.merge(key, step, Integer::sum) == 0) map.remove(key);
    }

    // word[i], v[i] are one change. Return the bonus total after each change.
    static long[] topThird(String[] word, int[] v) {
        long[] answers = new long[word.length];
        for (int i = 0; i < word.length; i++) {
            int x = v[i];
            if (word[i].equals("add")) {
                if (inTop > 0 && x > top.firstKey()) {
                    change(top, x, 1);
                    inTop++;
                    total += x;
                } else {
                    change(rest, x, 1);
                    inRest++;
                }
            } else if (inTop > 0 && x >= top.firstKey()) {
                change(top, x, -1);
                inTop--;
                total -= x;
            } else {
                change(rest, x, -1);
                inRest--;
            }
            int need = (inTop + inRest + 2) / 3;
            while (inTop < need) {
                int w = rest.lastKey();
                change(rest, w, -1);
                change(top, w, 1);
                inTop++;
                inRest--;
                total += w;
            }
            while (inTop > need) {
                int w = top.firstKey();
                change(top, w, -1);
                change(rest, w, 1);
                inTop--;
                inRest++;
                total -= w;
            }
            answers[i] = total;  // viz: total
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        String[] word = new String[q];
        int[] v = new int[q];
        for (int i = 0; i < q; i++) {
            word[i] = in.next();
            v[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long answer : topThird(word, v)) out.append(answer).append('\n');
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
