import java.io.*;
import java.util.*;

public class Main {
    // Bug: adds each new letter to the window counts but never removes the letter that falls out
    // on the left. After the first window the counts describe the whole prefix, not the window.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        String s = br.readLine().trim();
        String p = br.readLine().trim();
        int n = s.length(), m = p.length();
        int[] need = new int[26], have = new int[26];
        for (int i = 0; i < m; i++) need[p.charAt(i) - 'a']++;
        long count = 0;
        int first = -1;
        for (int r = 0; r < n; r++) {
            have[s.charAt(r) - 'a']++;
            if (r >= m - 1 && Arrays.equals(have, need)) {
                count++;
                if (first == -1) first = r - m + 2;
            }
        }
        System.out.println(count + " " + first);
    }
}
