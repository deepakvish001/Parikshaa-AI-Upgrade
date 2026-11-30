import java.io.*;
import java.util.*;

public class Main {
    // Wrong: keeps the vote totals in int. A total above about 2.1 * 10^9 wraps around
    // to a negative number, and the wrong candidate looks like the winner.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int b = Integer.parseInt(st.nextToken()), m = Integer.parseInt(st.nextToken());
        int[] totals = new int[m], won = new int[m], row = new int[m];
        for (int i = 0; i < b; i++) {
            st = new StringTokenizer(br.readLine());
            for (int j = 0; j < m; j++) {
                row[j] = Integer.parseInt(st.nextToken());
                totals[j] += row[j];
            }
            int best = 0;
            for (int j = 1; j < m; j++) if (row[j] > row[best]) best = j;
            won[best]++;
        }
        int winner = 0;
        for (int j = 1; j < m; j++) if (totals[j] > totals[winner]) winner = j;
        StringBuilder out = new StringBuilder();
        out.append(winner + 1).append('\n');
        for (int j = 0; j < m; j++) {
            if (j > 0) out.append(' ');
            out.append(won[j]);
        }
        System.out.println(out);
    }
}
