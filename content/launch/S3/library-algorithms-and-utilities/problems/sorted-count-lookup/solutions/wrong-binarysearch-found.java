import java.io.*;
import java.util.*;

public class Main {
    // Bug: Arrays.binarySearch only says WHETHER x is there (an index >= 0) and gives ANY one
    // index among equal values. Printing 1 when it is found is wrong as soon as a value
    // repeats: in the first sample 450 appears 3 times, but this prints 1.
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int n = (int) in.nval;
        in.nextToken();
        int q = (int) in.nval;
        int[] a = new int[n];
        for (int i = 0; i < n; i++) {
            in.nextToken();
            a[i] = (int) in.nval;
        }
        StringBuilder out = new StringBuilder();
        for (int j = 0; j < q; j++) {
            in.nextToken();
            int x = (int) in.nval;
            out.append(Arrays.binarySearch(a, x) >= 0 ? 1 : 0).append('\n');
        }
        System.out.print(out);
    }
}
