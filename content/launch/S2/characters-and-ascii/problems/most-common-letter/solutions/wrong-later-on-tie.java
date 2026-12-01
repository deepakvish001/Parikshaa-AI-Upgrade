import java.io.*;
import java.util.*;

public class Main {
    static int[] letterCounts(String s) {
        int[] cnt = new int[26];
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (c >= 'A' && c <= 'Z') c = (char) (c - 'A' + 'a');
            if (c >= 'a' && c <= 'z') cnt[c - 'a']++;
        }
        return cnt;
    }

    // Wrong: uses >= so a later letter with the same count replaces the earlier one.
    static int bestIndex(int[] cnt) {
        int best = -1, bestCount = 0;
        for (int i = 0; i < 26; i++) {
            if (cnt[i] > 0 && cnt[i] >= bestCount) {
                best = i;
                bestCount = cnt[i];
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
