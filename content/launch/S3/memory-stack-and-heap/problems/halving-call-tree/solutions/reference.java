import java.io.*;

public class Main {
    // b = number of bits of n (0 for n = 0). Then depth = b + 1 and calls = 2^(b+1) - 1.
    // For n <= 10^18, b <= 60, so calls <= 2^61 - 1: long, and the shift must be 1L << ...
    static long calls;
    static int depth;

    static void callsAndDepth(long n) {
        int bits = 0;                             // viz: start
        long m = n;
        while (m > 0) {
            m /= 2;
            bits++;                               // viz: halve
        }
        depth = bits + 1;
        calls = (1L << (bits + 1)) - 1;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < t; i++) {
            long n = Long.parseLong(br.readLine().trim());
            callsAndDepth(n);
            out.append(calls).append(' ').append(depth).append('\n');   // viz: answer
        }
        System.out.print(out);
    }
}
