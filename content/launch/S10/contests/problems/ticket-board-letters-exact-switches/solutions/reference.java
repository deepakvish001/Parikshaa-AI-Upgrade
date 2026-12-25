import java.io.*;
import java.util.*;

public class Main {
    // Return the smallest row, or "-1".
    static String ticketBoard(int n, int u, int k) {
        int z = n - u, blocks = k + 1;
        for (int start = 0; start < 2; start++) {
            int nBlocks = start == 0 ? (blocks + 1) / 2 : blocks / 2;
            int uBlocks = blocks - nBlocks;
            if (nBlocks > z || uBlocks > u || (nBlocks == 0 && z > 0) || (uBlocks == 0 && u > 0)) continue;
            StringBuilder row = new StringBuilder();
            int seenN = 0, seenU = 0;
            for (int i = 0; i < blocks; i++) {
                char letter = (i + start) % 2 == 0 ? 'N' : 'U';
                int size = 1;
                if (letter == 'N') {
                    if (++seenN == 1) size = z - nBlocks + 1;
                } else {
                    if (++seenU == uBlocks) size = u - uBlocks + 1;
                }
                for (int j = 0; j < size; j++) row.append(letter);  // viz: block
            }
            return row.toString();
        }
        return "-1";
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), u = in.nextInt(), k = in.nextInt();
        System.out.println(ticketBoard(n, u, k));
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
