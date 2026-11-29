import java.io.*;
import java.util.*;

public class Main {
    // Wrong: counts with cur and sets cur = 0 when a new letter starts a run. But that letter is
    // already the first of the new run, so every run after the first is counted one short.
    static String longestRun(String w) {
        char bestCh = w.charAt(0);
        int bestLen = 1;
        int cur = 1;
        for (int i = 1; i < w.length(); i++) {
            if (w.charAt(i) == w.charAt(i - 1)) cur++;
            else cur = 0;
            if (cur > bestLen) {
                bestLen = cur;
                bestCh = w.charAt(i);
            }
        }
        return bestCh + " " + bestLen;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) out.append(longestRun(br.readLine().trim())).append('\n');
        System.out.print(out);
    }
}
