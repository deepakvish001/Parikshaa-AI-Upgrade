import java.io.*;
import java.util.*;

public class Main {
    // bytes holds values 0..255. Return the number of characters, or -1.
    static int countCharacters(int[] bytes) {
        int need = 0, chars = 0;
        for (int b : bytes) {
            if (need > 0) {
                if ((b >> 6) != 2) return -1;
                need--;  // viz: follow
            } else {
                if ((b >> 7) == 0) need = 0;
                else if ((b >> 5) == 6) need = 1;
                else if ((b >> 4) == 14) need = 2;
                else if ((b >> 3) == 30) need = 3;
                else return -1;
                chars++;  // viz: start
            }
        }
        return need == 0 ? chars : -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] bytes = new int[n];
        for (int i = 0; i < n; i++) bytes[i] = in.nextInt();
        System.out.println(countCharacters(bytes));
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
