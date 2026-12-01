import java.io.*;

public class Main {
    // f[v] = how many visitors wear badge v. 10^6 + 1 ints are about 4 MB.
    // One badge can repeat 2 * 10^5 times, so f * (f - 1) and the answer need 64 bits.
    static final int MAXB = 1000000;

    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in), 1 << 16));
        in.nextToken();
        int n = (int) in.nval;
        int[] f = new int[MAXB + 1];
        int top = 0;
        for (int i = 0; i < n; i++) {
            in.nextToken();
            int x = (int) in.nval;
            f[x]++;                    // viz: count
            if (x > top) top = x;
        }
        long pairs = 0;
        for (int v = 1; v <= top; v++) {
            if (f[v] >= 2) {
                pairs += (long) f[v] * (f[v] - 1) / 2;   // viz: add
            }
        }
        StringBuilder out = new StringBuilder();
        out.append(pairs).append('\n');   // viz: answer
        System.out.print(out);
    }
}
