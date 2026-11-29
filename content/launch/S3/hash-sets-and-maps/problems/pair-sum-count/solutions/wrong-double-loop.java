import java.io.*;
import java.util.*;

public class Main {
    // Bug (speed): tries every pair i < j. Right answers, but n(n - 1) / 2 is about
    // 5 * 10^9 pairs for n = 10^5: several seconds, far past the 2 second limit.
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int n = (int) in.nval;
        in.nextToken();
        long k = (long) in.nval;
        long[] a = new long[n];
        for (int i = 0; i < n; i++) {
            in.nextToken();
            a[i] = (long) in.nval;
        }
        long pairs = 0;
        for (int i = 0; i < n; i++)
            for (int j = i + 1; j < n; j++)
                if (a[i] + a[j] == k) pairs++;
        System.out.print(pairs + "\n");
    }
}
