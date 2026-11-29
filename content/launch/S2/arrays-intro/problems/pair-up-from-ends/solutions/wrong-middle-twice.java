import java.io.*;
import java.util.*;

public class Main {
    // Wrong: runs the pair loop (n + 1) / 2 times to "include the middle", so for odd n
    // the middle student is printed as a pair with itself, like "50 50", instead of alone.
    static void printPairs(int[] a, StringBuilder out) {
        int n = a.length;
        for (int i = 0; i < (n + 1) / 2; i++) {
            out.append(a[i]).append(' ').append(a[n - 1 - i]).append('\n');
        }
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StreamTokenizer st = new StreamTokenizer(br);
        st.nextToken();
        int n = (int) st.nval;
        int[] a = new int[n];
        for (int i = 0; i < n; i++) {
            st.nextToken();
            a[i] = (int) st.nval;
        }
        StringBuilder out = new StringBuilder();
        printPairs(a, out);
        System.out.print(out);
    }
}
