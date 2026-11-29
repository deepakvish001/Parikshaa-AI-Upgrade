import java.io.*;

public class Main {
    // Bug: StreamTokenizer stores every number as a double, which has only 53 bits of precision.
    // 999999999999999999 becomes 10^18, so the answer for it is 1 too large.
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int t = (int) in.nval;
        StringBuilder out = new StringBuilder();
        for (int q = 0; q < t; q++) {
            in.nextToken();
            long n = (long) in.nval;
            out.append(n / 3 + n / 5 - n / 15).append('\n');
        }
        System.out.print(out);
    }
}
