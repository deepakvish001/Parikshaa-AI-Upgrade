import java.io.*;
import java.util.*;

public class Main {
    // Wrong: uses the code c itself as the box number. 'a' is 97, and the array has only 26 boxes,
    // so cnt[97] throws ArrayIndexOutOfBoundsException.
    static int[] countLetters(String s) {
        int[] cnt = new int[26];
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            cnt[c]++;
        }
        return cnt;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String s = br.readLine().trim();
        int[] cnt = countLetters(s);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < 26; i++)
            if (cnt[i] > 0) out.append((char) ('a' + i)).append(' ').append(cnt[i]).append('\n');
        System.out.print(out);
    }
}
