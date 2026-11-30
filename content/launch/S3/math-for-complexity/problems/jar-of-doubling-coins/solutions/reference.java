import java.io.*;

public class Main {
    // The total is 2^(k+1) - 1. For k = 62 that is 2^63 - 1 = Long.MAX_VALUE.
    // Build it as (2^k - 1) + 2^k so that 2^63 itself is never formed.
    static long jarTotal(int k) {
        long top = 1L << k;           // viz: top
        long before = top - 1;        // viz: before
        long total = before + top;    // viz: total
        return total;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StreamTokenizer in = new StreamTokenizer(br);
        in.nextToken();
        int t = (int) in.nval;
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < t; i++) {
            in.nextToken();
            int k = (int) in.nval;
            out.append(jarTotal(k)).append('\n');   // viz: answer
        }
        System.out.print(out);
    }
}
