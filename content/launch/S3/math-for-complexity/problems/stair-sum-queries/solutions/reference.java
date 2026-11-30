import java.io.*;

public class Main {
    // n * (n + 1) reaches about 10^18 for n = 10^9, so every value is long.
    static long stairSum(long n) {
        long both = n * (n + 1);      // viz: pairs
        long total = both / 2;        // viz: halve
        return total;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StreamTokenizer in = new StreamTokenizer(br);
        in.nextToken();
        int t = (int) in.nval;
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < t; i++) {
            in.nextToken();
            long n = (long) in.nval;   // n <= 10^9 is exact in a double
            out.append(stairSum(n)).append('\n');   // viz: answer
        }
        System.out.print(out);
    }
}
