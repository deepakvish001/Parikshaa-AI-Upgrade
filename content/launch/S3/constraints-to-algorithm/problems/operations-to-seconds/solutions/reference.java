import java.io.*;
import java.util.*;

public class Main {
    // c is up to 10^18, so c, s and the answer are long. No double anywhere.
    static long secondsNeeded(long c, long s) {
        long full = c / s;            // viz: full
        long left = c % s;            // viz: left
        if (left > 0) {
            full = full + 1;          // viz: extra
        }
        return full;
    }

    static StringTokenizer st = new StringTokenizer("");

    static String next(BufferedReader br) throws IOException {
        while (!st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        // StreamTokenizer reads numbers as double, which loses digits above 2^53, so parse the text.
        int t = Integer.parseInt(next(br));
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < t; i++) {
            long c = Long.parseLong(next(br));
            long s = Long.parseLong(next(br));
            out.append(secondsNeeded(c, s)).append('\n');   // viz: answer
        }
        System.out.print(out);
    }
}
