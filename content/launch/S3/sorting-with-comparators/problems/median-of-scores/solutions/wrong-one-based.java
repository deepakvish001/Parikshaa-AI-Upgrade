import java.io.*;
import java.util.*;

public class Main {
    // Bug: "the median is the ((n + 1) / 2)-th score" is true when counting from 1, but the
    // array counts from 0. a[(n + 1) / 2] is one place too far: 73 instead of 62 in the first
    // sample, and for n = 1 it is outside the array.
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int n = (int) in.nval;
        Integer[] a = new Integer[n];
        for (int i = 0; i < n; i++) {
            in.nextToken();
            a[i] = (int) in.nval;
        }
        Arrays.sort(a, (x, y) -> Integer.compare(x, y));
        System.out.print(a[(n + 1) / 2] + "\n");
    }
}
