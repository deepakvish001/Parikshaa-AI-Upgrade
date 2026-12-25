import java.io.*;
import java.util.*;

public class Main {
    static int[] fullRows(int r, int c, String[] hall) {
        int total = 0, first = 0;
        for (int i = 0; i < r; i++) {
            boolean full = true;
            for (int j = 0; j < c; j++) if (hall[i].charAt(j) == '.') full = false;
            if (full) {  // viz: row
                total++;
                if (first == 0) first = i + 1;
            }
        }
        return new int[] {total, first};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int r = in.nextInt();
        int c = in.nextInt();
        String[] hall = new String[r];
        for (int i = 0; i < r; i++) hall[i] = in.next();
        int[] answer = fullRows(r, c, hall);
        System.out.println(answer[0] + " " + answer[1]);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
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
