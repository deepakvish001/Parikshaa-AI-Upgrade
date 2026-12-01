import java.io.*;
import java.util.*;

public class Main {
    // Bug: multiplies only the two largest values. Two big negatives give a bigger product:
    // for -10 -9 1 2 it prints 2, but (-10) * (-9) = 90.
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int n = (int) in.nval;
        long[] a = new long[n];
        for (int i = 0; i < n; i++) {
            in.nextToken();
            a[i] = (long) in.nval;
        }
        Arrays.sort(a);
        System.out.print(a[n - 1] * a[n - 2] + "\n");
    }
}
