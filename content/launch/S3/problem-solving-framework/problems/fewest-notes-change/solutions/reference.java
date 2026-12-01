import java.io.*;
import java.util.*;

public class Main {
    static final long[] NOTES = {2000, 500, 200, 100, 50, 20, 10, 5, 2, 1};

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringTokenizer st = new StringTokenizer(br.readLine());
        int q = Integer.parseInt(st.nextToken());
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            String s = br.readLine().trim();
            // long, not int: the amount reaches 10^18 and a count 5 * 10^14.
            long amount = Long.parseLong(s);
            long[] counts = new long[10];
            long total = 0, rest = amount;
            for (int k = 0; k < 10; k++) {
                long d = NOTES[k];
                long take = rest / d;
                rest -= take * d;                                              // viz: note
                counts[k] = take;
                total += take;
            }
            out.append(total);
            for (int k = 0; k < 10; k++) out.append(' ').append(counts[k]);
            out.append('\n');                                                  // viz: answer
        }
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }
}
