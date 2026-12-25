import java.io.*;
import java.util.*;

public class Main {
    static int[][] step = new int[200005][26];
    static int[] link = new int[200005], size = new int[200005];
    static int states = 1;

    static int cloneOf(int p, int c, int q) {
        int k = states++;
        step[k] = step[q].clone();
        link[k] = link[q];
        size[k] = size[p] + 1;
        for (; p >= 0 && step[p][c] == q; p = link[p]) step[p][c] = k;
        link[q] = k;
        return k;
    }

    static long bothWays(String[] ropes) {
        link[0] = -1;
        for (String rope : ropes) {
            String reversed = new StringBuilder(rope).reverse().toString();
            for (String text : new String[] {rope, reversed}) {
                int last = 0;
                for (int i = 0; i < text.length(); i++) {
                    int c = text.charAt(i) - 'a', q = step[last][c];
                    if (q != 0) {
                        last = size[q] == size[last] + 1 ? q : cloneOf(last, c, q);
                        continue;
                    }
                    int fresh = states++;
                    size[fresh] = size[last] + 1;
                    int p = last;
                    for (; p >= 0 && step[p][c] == 0; p = link[p]) step[p][c] = fresh;
                    if (p >= 0) {
                        q = step[p][c];
                        link[fresh] = size[q] == size[p] + 1 ? q : cloneOf(p, c, q);
                    }
                    last = fresh;
                }
            }
        }
        long total = 0;
        for (int v = 1; v < states; v++) total += size[v] - size[link[v]];
        return total;  // viz: all
    }

    static long palindromes(String[] ropes) {
        int[] length = new int[50005], back = new int[50005];
        int[][] child = new int[50005][26];
        length[0] = -1;
        int nodes = 2;
        for (String rope : ropes) {
            int last = 1;
            for (int i = 0; i < rope.length(); i++) {
                char letter = rope.charAt(i);
                int c = letter - 'a';
                while (i - length[last] - 1 < 0 || rope.charAt(i - length[last] - 1) != letter) last = back[last];
                if (child[last][c] == 0) {
                    int node = nodes++, suffix = 1;
                    if (length[last] >= 0) {
                        int p = back[last];
                        while (i - length[p] - 1 < 0 || rope.charAt(i - length[p] - 1) != letter) p = back[p];
                        suffix = child[p][c];
                    }
                    length[node] = length[last] + 2;
                    back[node] = suffix;
                    child[last][c] = node;  // viz: pal
                }
                last = child[last][c];
            }
        }
        return nodes - 2;
    }

    // Return the number of different sightings.
    static long sightings(String[] ropes) {
        long every = bothWays(ropes);
        long mirror = palindromes(ropes);
        return (every + mirror) / 2;  // viz: half
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String[] ropes = new String[n];
        for (int i = 0; i < n; i++) ropes[i] = in.next();
        System.out.println(sightings(ropes));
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
