import java.io.*;
import java.util.*;

public class Main {
    // Bug: rule 3 is skipped. The winner keeps the strength he started with, so the
    // strongest player always wins every match and the printed strength is wrong too.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StreamTokenizer st = new StreamTokenizer(br);
        st.nextToken();
        int k = (int) st.nval;
        int n = 1 << k;
        long[] s = new long[n + 1];
        for (int i = 1; i <= n; i++) {
            st.nextToken();
            s[i] = (long) st.nval;
        }
        int[] alive = new int[n];
        for (int i = 0; i < n; i++) alive[i] = i + 1;
        int size = n;
        StringBuilder rounds = new StringBuilder();
        while (size > 1) {
            int[] nxt = new int[size / 2];
            for (int i = 0; i < size; i += 2) {
                int a = alive[i], b = alive[i + 1];
                boolean aWins = s[a] > s[b] || (s[a] == s[b] && a > b);
                nxt[i / 2] = aWins ? a : b;
            }
            alive = nxt;
            size /= 2;
            for (int i = 0; i < size; i++) {
                if (i > 0) rounds.append(' ');
                rounds.append(alive[i]);
            }
            rounds.append('\n');
        }
        StringBuilder out = new StringBuilder();
        out.append(alive[0]).append(' ').append(s[alive[0]]).append('\n').append(rounds);
        System.out.print(out);
    }
}
