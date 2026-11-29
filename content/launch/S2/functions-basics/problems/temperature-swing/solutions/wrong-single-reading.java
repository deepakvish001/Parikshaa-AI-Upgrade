import java.io.*;
import java.util.*;

public class Main {
    static int maxOfTwo(int x, int y) { return x > y ? x : y; }

    static int minOfTwo(int x, int y) { return x < y ? x : y; }

    // Wrong: thinks a station with only one reading has a swing equal to that reading,
    // but with one reading the highest and the lowest are the same, so the swing is 0.
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int t = (int) in.nval;
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            in.nextToken();
            int n = (int) in.nval;
            in.nextToken();
            int first = (int) in.nval;
            if (n == 1) {
                out.append(first).append('\n');
                continue;
            }
            int hi = first, lo = first;
            for (int i = 1; i < n; i++) {
                in.nextToken();
                int x = (int) in.nval;
                hi = maxOfTwo(hi, x);
                lo = minOfTwo(lo, x);
            }
            out.append(hi - lo).append('\n');
        }
        System.out.print(out);
    }
}
