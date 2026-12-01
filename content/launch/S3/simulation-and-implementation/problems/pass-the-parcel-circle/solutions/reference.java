import java.io.*;
import java.util.*;

public class Main {
    // The clockwise move for a step s when m children sit: s mod m, never negative.
    // s is reduced first, so idx + reduce(s, m) is below 2 * m and cannot overflow.
    static int reduce(long s, int m) {
        long r = s % m;
        return (int) (r < 0 ? r + m : r);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(n > 1 ? br.readLine() : "");
        ArrayList<Integer> kids = new ArrayList<>();
        for (int i = 1; i <= n; i++) kids.add(i);
        int idx = 0;
        StringBuilder left = new StringBuilder();
        for (int j = 0; j < n - 1; j++) {
            long s = Long.parseLong(st.nextToken());
            int m = kids.size();
            idx = (idx + reduce(s, m)) % m;                                    // viz: pass
            int gone = kids.remove(idx);
            if (j > 0) left.append(' ');
            left.append(gone);                                                 // viz: leave
            if (idx == kids.size()) idx = 0;
        }
        StringBuilder out = new StringBuilder();
        out.append(left).append('\n').append(kids.get(0)).append('\n');        // viz: winner
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }
}
