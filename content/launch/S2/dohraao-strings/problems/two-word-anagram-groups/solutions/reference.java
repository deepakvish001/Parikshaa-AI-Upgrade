import java.io.*;
import java.util.*;

public class Main {
    // 26 boxes: box 0 counts 'a', box 1 counts 'b', and so on.
    static int[] letterCounts(String w) {
        int[] count = new int[26];
        for (int i = 0; i < w.length(); i++) count[w.charAt(i) - 'a']++;
        return count;
    }

    static long countAnagramPairs(String[] words) {
        int n = words.length;
        int[][] sigs = new int[n][];
        for (int i = 0; i < n; i++) {
            sigs[i] = letterCounts(words[i]);  // viz: sig
        }
        long pairs = 0;
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                if (Arrays.equals(sigs[i], sigs[j])) {
                    pairs++;  // viz: pair
                }
            }
        }
        return pairs;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String[] words = new String[n];
        for (int i = 0; i < n; i++) words[i] = in.next();
        System.out.println(countAnagramPairs(words));
    }
}

// Reads words and numbers fast. Make one with In in = new In(); then call in.next(), in.nextInt() or in.nextLong().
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
