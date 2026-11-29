import java.io.*;

public class Main {
    // Bug: compares only neighbours in the input order. The two closest values need not stand
    // next to each other in the input (10 50 12: the answer 2 is between positions 1 and 3).
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int n = (int) in.nval;
        long[] a = new long[n];
        for (int i = 0; i < n; i++) {
            in.nextToken();
            a[i] = (long) in.nval;
        }
        long best = Long.MAX_VALUE;
        for (int i = 0; i + 1 < n; i++) best = Math.min(best, Math.abs(a[i + 1] - a[i]));
        System.out.print(best + "\n");
    }
}
