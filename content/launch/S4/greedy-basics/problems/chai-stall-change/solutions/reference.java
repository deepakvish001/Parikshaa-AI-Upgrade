import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] notes = new int[n];
        for (int i = 0; i < n; i++) notes[i] = in.nextInt();
        int tens = 0, twenties = 0;  // a 50 is never useful as change
        for (int i = 0; i < n; i++) {
            int note = notes[i];
            boolean ok;
            if (note == 10) {
                tens++;  // viz: ten
                continue;
            }
            if (note == 20) {
                ok = tens >= 1;  // the change of 10 must be a 10 note
                if (ok) {
                    tens--;
                    twenties++;  // viz: twenty
                }
            } else {
                // Change of 40 with the biggest notes first: 20 + 20, else 20 + 10 + 10, else 4 tens.
                int use20 = Math.min(2, twenties);
                int need10 = (40 - 20 * use20) / 10;
                ok = tens >= need10;
                if (ok) {
                    twenties -= use20;
                    tens -= need10;  // viz: fifty
                }
            }
            if (!ok) {
                System.out.println(i + 1);  // viz: stuck
                return;
            }
        }
        System.out.println("YES");
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
