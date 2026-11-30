import java.io.*;

public class Main {
    // Two numbers have an even sum exactly when they have the same parity.
    // The answer can be about 2 * 10^10, so the counts and the answer are long.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StreamTokenizer in = new StreamTokenizer(br);
        in.nextToken();
        int n = (int) in.nval;
        long even = 0, odd = 0;
        for (int i = 0; i < n; i++) {
            in.nextToken();
            long x = (long) in.nval;   // values are at most 10^9, exact in a double
            if (x % 2 == 0) {
                even++;                // viz: even
            } else {
                odd++;                 // viz: odd
            }
        }
        long pairs = even * (even - 1) / 2 + odd * (odd - 1) / 2;
        StringBuilder out = new StringBuilder();
        out.append(pairs).append('\n');   // viz: count
        System.out.print(out);
    }
}
