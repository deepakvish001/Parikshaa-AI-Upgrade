import java.io.*;
import java.util.*;

public class Main {
    static int[] seatGuests(int A, int B, int[] s) {
        final int FAR = 1000000;
        int[][] fam = new int[A + 1][B + 1];
        for (int[] row : fam) Arrays.fill(row, FAR);
        fam[0][0] = 0;
        for (int x : s)
            for (int a = A; a >= 0; a--)
                for (int b = B; b >= 0; b--) {
                    if (a >= x) fam[a][b] = Math.min(fam[a][b], fam[a - x][b] + 1);
                    if (b >= x) fam[a][b] = Math.min(fam[a][b], fam[a][b - x] + 1);
                }
        int people = 0, count = 0;
        for (int a = 0; a <= A; a++)
            for (int b = 0; b <= B; b++)
                if (fam[a][b] < FAR && (a + b > people || (a + b == people && fam[a][b] < count))) {
                    people = a + b;  // viz: family
                    count = fam[a][b];
                }
        return new int[] {people, count};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), A = in.nextInt(), B = in.nextInt();
        int[] s = new int[n];
        for (int i = 0; i < n; i++) s[i] = in.nextInt();
        int[] answer = seatGuests(A, B, s);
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
