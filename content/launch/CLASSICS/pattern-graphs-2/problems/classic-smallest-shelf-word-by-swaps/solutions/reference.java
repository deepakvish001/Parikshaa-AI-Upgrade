import java.io.*;
import java.util.*;

public class Main {
    static int root(int[] parent, int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }

    // Pair i is (a[i], b[i]), places counted from 1. Return the smallest word.
    static String smallestShelf(String s, int[] a, int[] b) {
        int n = s.length();
        int[] parent = new int[n];
        for (int i = 0; i < n; i++) parent[i] = i;
        for (int i = 0; i < a.length; i++) {
            parent[root(parent, a[i] - 1)] = root(parent, b[i] - 1);  // viz: join
        }
        int[][] have = new int[n][26];
        for (int i = 0; i < n; i++) have[root(parent, i)][s.charAt(i) - 'a']++;
        char[] word = new char[n];
        int[] nextLetter = new int[n];
        for (int i = 0; i < n; i++) {
            int r = root(parent, i);
            while (have[r][nextLetter[r]] == 0) nextLetter[r]++;
            word[i] = (char) ('a' + nextLetter[r]);  // viz: put
            have[r][nextLetter[r]]--;
        }
        return new String(word);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        int m = in.nextInt();
        int[] a = new int[m];
        int[] b = new int[m];
        for (int i = 0; i < m; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        System.out.println(smallestShelf(s, a, b));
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
