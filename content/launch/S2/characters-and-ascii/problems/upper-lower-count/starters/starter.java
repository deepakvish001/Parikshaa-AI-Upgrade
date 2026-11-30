import java.io.*;
import java.util.*;

public class Main {
    // Return 0 for a capital letter, 1 for a small letter, 2 for a digit, 3 for anything else.
    static int groupOf(char c) {
        // TODO: your code here
        return 3;
    }

    // Return 4 counts: capitals, small letters, digits, others.
    static int[] countGroups(String s) {
        int[] cnt = new int[4];
        // TODO: your code here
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
