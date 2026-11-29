import java.io.*;
import java.util.*;

public class Main {
    static int lettersToDelete(String a, String b) {
        // One box per letter: + for every letter of a, - for every letter of b.
        int[] cnt = new int[26];
        for (int i = 0; i < a.length(); i++) cnt[a.charAt(i) - 'a']++;
        for (int i = 0; i < b.length(); i++) cnt[b.charAt(i) - 'a']--;
        // A box with value v means |v| copies of that letter have no partner: they must be deleted.
        int total = 0;
        for (int k = 0; k < 26; k++) {
            int d = Math.abs(cnt[k]);
            if (d > 0) {
                total += d;  // viz: add
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String a = in.next(), b = in.next();
            out.append(lettersToDelete(a, b)).append('\n');
        }
        System.out.print(out);
    }
}

// Reads input fast. Here you call in.nextInt() for a number and in.next() for one word.
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    String nextLine() throws IOException {
        st = null;
        return br.readLine();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
