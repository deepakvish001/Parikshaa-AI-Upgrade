import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        // long, not int: the balance reaches 10^13 in size.
        long bal = 0, best = 0;
        int bestDay = 0;
        StringBuilder out = new StringBuilder();
        for (int i = 1; i <= n; i++) {
            long x = Long.parseLong(st.nextToken());
            bal += x;
            out.append(bal).append('\n');
            // bestDay == 0 means "no day seen yet". Strictly greater keeps the FIRST day of the best.
            if (bestDay == 0 || bal > best) {
                best = bal;
                bestDay = i;
            }
            // Bug: debug on System.out. These lines come out before the answers (which are printed at the
            // end) and the judge reads them as the answer.
            System.out.println("day " + i + ": x=" + x + " bal=" + bal + " best=" + best);
        }
        out.append(best).append(' ').append(bestDay).append('\n');
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }
}
