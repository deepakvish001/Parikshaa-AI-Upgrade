import java.io.*;
import java.util.*;

public class Main {
    // Wrong: Arrays.copyOfRange(a, l - 1, r - 1) leaves out a[r - 1], the last day of the range,
    // because the end index of copyOfRange is already exclusive. The range is one day short, so
    // b.length - k points one place too low: it prints the (k + 1)-th largest of the shorter range,
    // and it crashes when k is the whole range.
    static Random rng = new Random();

    static int quickselect(int[] b, int idx) {
        int lo = 0, hi = b.length - 1;
        while (true) {
            int v = b[lo + rng.nextInt(hi - lo + 1)];
            int lt = lo, i = lo, gt = hi;
            while (i <= gt) {
                if (b[i] < v) {
                    int x = b[lt]; b[lt] = b[i]; b[i] = x;
                    lt++; i++;
                } else if (b[i] > v) {
                    int x = b[gt]; b[gt] = b[i]; b[i] = x;
                    gt--;
                } else {
                    i++;
                }
            }
            if (idx < lt) hi = lt - 1;
            else if (idx <= gt) return v;
            else lo = gt + 1;
        }
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StreamTokenizer st = new StreamTokenizer(br);
        st.nextToken();
        int n = (int) st.nval;
        st.nextToken();
        int q = (int) st.nval;
        int[] a = new int[n];
        for (int i = 0; i < n; i++) {
            st.nextToken();
            a[i] = (int) st.nval;
        }
        StringBuilder out = new StringBuilder();
        for (int t = 0; t < q; t++) {
            st.nextToken();
            int l = (int) st.nval;
            st.nextToken();
            int r = (int) st.nval;
            st.nextToken();
            int k = (int) st.nval;
            int[] b = Arrays.copyOfRange(a, l - 1, r - 1);
            out.append(quickselect(b, b.length - k)).append('\n');
        }
        System.out.print(out);
    }
}
