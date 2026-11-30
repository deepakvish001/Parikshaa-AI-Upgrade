import java.io.*;
import java.util.*;

public class Main {
    // 0 = capital letter, 1 = small letter, 2 = digit, 3 = anything else (spaces too).
    static int groupOf(char c) {
        if (c >= 'A' && c <= 'Z') return 0;
        if (c >= 'a' && c <= 'z') return 1;
        if (c >= '0' && c <= '9') return 2;
        return 3;
    }

    static int[] countGroups(String s) {
        int[] cnt = new int[4];
        for (int i = 0; i < s.length(); i++) {
            int g = groupOf(s.charAt(i));
            cnt[g]++;  // viz: count
        }
        return cnt;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.nextLine();
        int[] cnt = countGroups(s);
        System.out.println(cnt[0] + " " + cnt[1] + " " + cnt[2] + " " + cnt[3]);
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
