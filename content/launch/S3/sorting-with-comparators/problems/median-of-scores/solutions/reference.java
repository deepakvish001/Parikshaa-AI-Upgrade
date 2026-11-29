import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int n = (int) in.nval;
        Integer[] a = new Integer[n];
        for (int i = 0; i < n; i++) {
            in.nextToken();
            a[i] = (int) in.nval;                                              // viz: read
        }
        // Integer.compare(x, y) is negative when x < y: ascending order, with no subtraction.
        // (Arrays.sort on an int[] gives the same order without a comparator.)
        Arrays.sort(a, (x, y) -> Integer.compare(x, y));                       // viz: sorted
        int mid = n / 2;
        StringBuilder out = new StringBuilder();
        out.append(a[mid]).append('\n');                                       // viz: answer
        System.out.print(out);
    }
}
