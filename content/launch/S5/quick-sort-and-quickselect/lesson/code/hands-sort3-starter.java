import java.io.*;
import java.util.*;
import java.util.concurrent.ThreadLocalRandom;

public class Main {
    static int[] a;

    static void swap(int x, int y) { int t = a[x]; a[x] = a[y]; a[y] = t; }

    // Sort a[lo..hi]: random pivot value, three-way split, recurse into the
    // smaller of the < part and the > part, loop on the bigger one.
    static void sort(int lo, int hi) {
        // TODO: your code here
    }

    public static void main(String[] args) throws IOException {
        StreamTokenizer st = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        st.nextToken();
        int n = (int) st.nval;
        a = new int[n];
        for (int i = 0; i < n; i++) { st.nextToken(); a[i] = (int) st.nval; }
        sort(0, n - 1);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) sb.append(i > 0 ? " " : "").append(a[i]);
        System.out.println(sb);
    }
}
