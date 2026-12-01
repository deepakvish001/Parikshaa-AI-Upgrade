import java.io.*;

public class Main {
    // Precompute every factorial once, in a loop: O(maxN + t). No recursion, so no deep stack.
    // fact[i - 1] < 10^9 + 7 and i <= 10^6, so the product is below 10^16: it needs long.
    static final long MOD = 1000000007L;

    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int t = readInt(in);
        int[] ns = new int[t];
        int top = 0;
        for (int k = 0; k < t; k++) {
            ns[k] = readInt(in);
            top = Math.max(top, ns[k]);
        }
        long[] fact = new long[top + 1];
        fact[0] = 1;
        for (int i = 1; i <= top; i++) {
            fact[i] = fact[i - 1] * i % MOD;          // viz: grow
        }
        StringBuilder out = new StringBuilder();
        for (int n : ns) {
            out.append(fact[n]).append('\n');         // viz: answer
        }
        System.out.print(out);
    }

    static int readInt(DataInputStream in) throws IOException {
        int c = in.read();
        while (c < '0' || c > '9') c = in.read();
        int value = 0;
        while (c >= '0' && c <= '9') {
            value = value * 10 + (c - '0');
            c = in.read();
        }
        return value;
    }
}
