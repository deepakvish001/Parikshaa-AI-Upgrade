import java.io.*;
import java.util.*;

public class Main {
    static long[] census(String word) {
        int most = 2 * word.length() + 2;
        int[] link = new int[most], length = new int[most];
        int[][] go = new int[most][26];
        link[0] = -1;
        int states = 1, last = 0;
        for (int i = 0; i < word.length(); i++) {
            int c = word.charAt(i) - 'a', cur = states++;
            length[cur] = length[last] + 1;
            int p = last;
            while (p >= 0 && go[p][c] == 0) {
                go[p][c] = cur;
                p = link[p];
            }
            if (p >= 0) {
                int q = go[p][c];
                if (length[p] + 1 == length[q]) link[cur] = q;
                else {
                    int clone = states++;
                    length[clone] = length[p] + 1;
                    link[clone] = link[q];
                    go[clone] = go[q].clone();
                    while (p >= 0 && go[p][c] == q) {
                        go[p][c] = clone;
                        p = link[p];
                    }
                    link[q] = link[cur] = clone;
                }
            }
            last = cur;
        }
        int[] at = new int[word.length() + 2], order = new int[states], grundy = new int[states];
        for (int s = 0; s < states; s++) at[length[s] + 1]++;
        for (int l = 1; l < at.length; l++) at[l] += at[l - 1];
        for (int s = 0; s < states; s++) order[at[length[s]]++] = s;
        long[] words = new long[28];
        for (int i = states - 1; i >= 0; i--) {
            int state = order[i];
            int seen = 0;
            for (int c = 0; c < 26; c++)
                if (go[state][c] != 0) seen |= 1 << grundy[go[state][c]];
            int g = Integer.numberOfTrailingZeros(~seen);
            grundy[state] = g;  // viz: state
            if (state != 0) words[g] += length[state] - length[link[state]];
        }
        return words;
    }

    static long winningPairs(String a, String b) {
        long[] first = census(a), second = census(b);
        long na = 0, nb = 0, equal = 0;
        for (int g = 0; g < 28; g++) {
            na += first[g];
            nb += second[g];
            equal += first[g] * second[g];
        }
        return na * nb - equal;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String a = in.next();
        String b = in.next();
        System.out.println(winningPairs(a, b));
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
