import java.io.*;
import java.util.*;

public class Main {
    // Return 26 counts: box i counts the letter 'a' + i, small or capital. Skip everything that is not a letter.
    static int[] letterCounts(String s) {
        int[] cnt = new int[26];
        // TODO: your code here
        return cnt;
    }

    // Return the box with the biggest count (the earlier box on a tie), or -1 if every box is 0.
    static int bestIndex(int[] cnt) {
        // TODO: your code here
        return -1;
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
