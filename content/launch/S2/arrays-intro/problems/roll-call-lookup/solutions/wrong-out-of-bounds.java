import java.io.*;
import java.util.*;

public class Main {
    // Wrong: reads box r instead of box r - 1. Most answers are the next student's mark,
    // and for roll n the index n is outside 0..n-1, so Java throws ArrayIndexOutOfBoundsException.
    static int markOf(int[] a, int r) {
        return a[r];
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
        st.nextToken();
        int q = (int) st.nval;
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            st.nextToken();
            int r = (int) st.nval;
            out.append(markOf(a, r)).append('\n');
        }
        System.out.print(out);
    }
}
