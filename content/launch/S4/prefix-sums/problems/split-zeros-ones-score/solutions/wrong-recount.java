import java.io.*;
import java.util.*;

public class Main {
    // Correct answers, but too slow: for every divider it counts both crates again from the
    // start. That is n - 1 dividers times n mangoes, about 2.5 * 10^11 steps for n = 5 * 10^5.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        char[] s = br.readLine().trim().toCharArray();
        int best = -1, bestCut = 0;
        for (int p = 1; p < n; p++) {
            int score = 0;
            for (int i = 0; i < p; i++) if (s[i] == '0') score++;
            for (int i = p; i < n; i++) if (s[i] == '1') score++;
            if (score > best) { best = score; bestCut = p; }
        }
        System.out.println(best + " " + bestCut);
    }
}
