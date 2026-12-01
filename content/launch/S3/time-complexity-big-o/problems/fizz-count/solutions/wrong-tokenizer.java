import java.io.*;

public class Main {
    // Bug: StreamTokenizer stores every number as a double, which has only 53 bits of precision.
    // A value near 10^18 comes back as a nearby but different number, so its answer is wrong
    // (999999999999999999 prints 466666666666666726 instead of 466666666666666666).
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
