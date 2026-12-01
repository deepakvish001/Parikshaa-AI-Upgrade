import java.io.*;

public class Main {
    // One pass: keep the best score so far. Start from a[0], never from 0, because scores can be negative.
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in), 1 << 16));
        in.nextToken();
        int n = (int) in.nval;
        int[] a = new int[n];
        for (int i = 0; i < n; i++) {
            in.nextToken();
            a[i] = (int) in.nval;
        }
        int best = a[0];                       // viz: first
        StringBuilder out = new StringBuilder(12 * n + 1);
        for (int i = 0; i < n; i++) {
            int x = a[i];
            if (x > best) {
                best = x;                      // viz: better
            }
            if (i > 0) out.append(' ');
            out.append(best);                  // viz: record
        }
        out.append('\n');
        System.out.print(out);
    }
}
