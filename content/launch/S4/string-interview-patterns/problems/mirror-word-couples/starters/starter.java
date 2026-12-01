import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        // 1 word per line; a blank line is the empty word (so read lines, not tokens)
        String[] words = new String[n];
        for (int i = 0; i < n; i++) {
            String line = br.readLine();
            words[i] = line == null ? "" : line.trim();
        }
        long total = 0;
        // TODO: count the ordered pairs (i, j), i != j, for which words[i] + words[j] reads the same backwards
        System.out.println(total);
    }
}
