import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int tc = 0; tc < t; tc++) {
            int n = Integer.parseInt(br.readLine().trim());
            char[] s = br.readLine().trim().toCharArray();
            int changes = 0;
            // Start at flag 1: flag 0 has no left neighbour.
            for (int i = 1; i < n; i++) {
                if (s[i] == s[i - 1]) {
                    s[i] = '*';
                    changes++;                                                 // viz: repaint
                }
            }
            out.append(changes).append('\n');                                  // viz: answer
        }
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }
}
