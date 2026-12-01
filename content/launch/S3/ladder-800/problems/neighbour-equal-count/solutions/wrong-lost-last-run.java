import java.io.*;
import java.util.*;

// WRONG: adds run / 2 for every run of equal flags, but only when a different colour
// follows. The last run has nothing after it, so its repaints are never added.
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int tc = 0; tc < t; tc++) {
            int n = Integer.parseInt(br.readLine().trim());
            String s = br.readLine().trim();
            int changes = 0, run = 1;
            for (int i = 1; i < n; i++) {
                if (s.charAt(i) == s.charAt(i - 1)) {
                    run++;
                } else {
                    changes += run / 2;
                    run = 1;
                }
            }
            out.append(changes).append('\n');
        }
        System.out.print(out);
    }
}
