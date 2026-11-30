import java.io.*;
import java.util.*;

public class Main {
    // Bug: Arrays.stream(a).sum() on an int[] is an IntStream sum, and it returns an int.
    // The total overflows once it passes 2147483647: in the second sample 5500000000 becomes
    // 1205032704. asLongStream().sum() or a long loop fixes it.
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int n = (int) in.nval;
        int[] a = new int[n];
        for (int i = 0; i < n; i++) {
            in.nextToken();
            a[i] = (int) in.nval;
        }
        int total = Arrays.stream(a).sum();
        int best = a[0], pos = 1;
        for (int i = 1; i < n; i++) {
            if (a[i] > best) {
                best = a[i];
                pos = i + 1;
            }
        }
        System.out.print(total + "\n" + best + " " + pos + "\n");
    }
}
