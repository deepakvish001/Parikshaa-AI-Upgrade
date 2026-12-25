import java.io.*;
import java.util.*;

public class Main {
    // Return the row as a string, or "-1".
    static String pawnRow(int n, int k) {
        if (k == n) return "0".repeat(n / 2) + "1".repeat(n / 2);
        if (k < 8) return "-1";
        if (k == 9 && n % 6 == 0) return n <= 18 ? "001011100101110010".substring(0, n) : "-1";
        StringBuilder row = new StringBuilder();
        String block = "001011", back = "";
        if (k == 8) {
            block = "011001";
        } else if (k == 9) {
            back = "1";
        } else if (k == 10 && n % 6 == 4) {
            block = "010110";
            back = "10";
        } else {
            int[] extra = {0, 1, 2, 1, 2, 1};
            int moreOnes = extra[(n - k + 6) % 6];
            int p = (k - 6 - moreOnes) / 2;
            row.append("0".repeat(p)).append("1".repeat(p + moreOnes));
        }
        int length = n - row.length() - back.length();
        for (int i = 0; i < length; i++) row.append(block.charAt(i % 6));
        return row.append(back).toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), k = in.nextInt();
            out.append(pawnRow(n, k)).append('\n');  // viz: order
        }
        System.out.print(out);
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
