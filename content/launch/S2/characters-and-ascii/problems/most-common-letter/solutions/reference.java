import java.io.*;
import java.util.*;

public class Main {
    // 26 boxes, one per letter. A capital is first turned into its small letter; other characters are skipped.
    static int[] letterCounts(String s) {
        int[] cnt = new int[26];
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (c >= 'A' && c <= 'Z') c = (char) (c - 'A' + 'a');
            if (c >= 'a' && c <= 'z') {
                int pos = c - 'a';
                cnt[pos]++;  // viz: count
            }
        }
        return cnt;
    }

    // The box with the biggest count; strict > keeps the earlier letter on a tie. -1 if every box is 0.
    static int bestIndex(int[] cnt) {
        int best = -1, bestCount = 0;
        for (int i = 0; i < 26; i++) {
            if (cnt[i] > bestCount) {
                best = i;
                bestCount = cnt[i];  // viz: best
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.nextLine();
        int[] cnt = letterCounts(s);
        int b = bestIndex(cnt);
        if (b == -1) System.out.println("NONE");
        else System.out.println((char) ('a' + b) + " " + cnt[b]);
    }
}

// Reads one whole line fast, spaces included. You only call in.nextLine().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));

    String nextLine() throws IOException {
        String line = br.readLine();
        return line == null ? "" : line;
    }
}
