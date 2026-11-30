import java.io.*;
import java.util.*;

public class Main {
    // Two indices walk in from both ends; one mismatch is enough to say no.
    static boolean isPalindrome(String w) {
        int i = 0, j = w.length() - 1;
        while (i < j) {
            if (w.charAt(i) != w.charAt(j)) return false;
            i++;
            j--;
        }
        return true;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String line = in.nextLine();
        StringTokenizer words = new StringTokenizer(line, " ");
        String best = "";
        while (words.hasMoreTokens()) {
            String w = words.nextToken();
            boolean pal = isPalindrome(w);  // viz: check
            if (pal && w.length() > best.length()) {
                best = w;  // viz: best
            }
        }
        if (best.isEmpty()) System.out.println("NONE");
        else System.out.println(best + " " + best.length());
    }
}

// Reads input fast. Make one with In in = new In(); then call in.next(), in.nextInt() or in.nextLong()
// for words and numbers, or in.nextLine() for one whole line.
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
