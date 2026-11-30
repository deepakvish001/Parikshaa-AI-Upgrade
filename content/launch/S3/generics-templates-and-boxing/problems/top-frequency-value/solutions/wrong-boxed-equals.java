import java.io.*;
import java.util.*;

public class Main {
    // Bug: the values are boxed in an Integer[], and a[j] == a[i] compares the boxes, not the numbers.
    // Java reuses boxes only for -128..127, so equal values above 127 look different and every run has length 1.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StreamTokenizer st = new StreamTokenizer(br);
        st.nextToken();
        int n = (int) st.nval;
        Integer[] a = new Integer[n];
        for (int i = 0; i < n; i++) {
            st.nextToken();
            a[i] = (int) st.nval;
        }
        Arrays.sort(a);
        Integer best = a[0];
        int bestCount = 0;
        int i = 0;
        while (i < n) {
            int j = i;
            while (j < n && a[j] == a[i]) j++;
            if (j - i > bestCount) {
                best = a[i];
                bestCount = j - i;
            }
            i = j;
        }
        System.out.println(best + " " + bestCount);
    }
}
