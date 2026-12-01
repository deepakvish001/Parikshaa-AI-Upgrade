import java.io.*;
import java.util.*;

// Mistake: counts only the rupees in the box, not the notes. It even counts the 50 notes,
// which can never be given as change for 10 or 40. With 4 tens and then two 50s, the box
// holds 50 rupees before the second 50, but only as one 50 note, so no 40 can be made.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long box = 0;
        for (int i = 0; i < n; i++) {
            int note = in.nextInt();
            int change = note - 10;
            if (box < change) {
                System.out.println(i + 1);
                return;
            }
            box += note - change;
        }
        System.out.println("YES");
    }
}

class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }
}
