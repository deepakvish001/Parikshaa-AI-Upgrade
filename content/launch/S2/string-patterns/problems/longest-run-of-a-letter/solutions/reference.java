import java.io.*;
import java.util.*;

public class Main {
    // i is where the current run starts; j moves while w[j] is the same letter.
    // When j stops, the run is w[i..j-1] with length j - i, and the next run starts at j.
    // Every run, the last one too, is measured inside the loop. Strict > keeps the first run on a tie.
    static String longestRun(String w) {
        int n = w.length();
        char bestCh = w.charAt(0);
        int bestLen = 0;
        int i = 0;
        while (i < n) {
            int j = i;
            while (j < n && w.charAt(j) == w.charAt(i)) j++;
            int length = j - i;  // viz: run
            if (length > bestLen) {
                bestLen = length;
                bestCh = w.charAt(i);
            }
            i = j;
        }
        return bestCh + " " + bestLen;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String w = in.next();
            String answer = longestRun(w);
            out.append(answer).append('\n');  // viz: print
        }
        System.out.print(out);
    }
}

// Reads input fast. Here you only call in.next() (the next word) and in.nextInt() / in.nextLong().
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
