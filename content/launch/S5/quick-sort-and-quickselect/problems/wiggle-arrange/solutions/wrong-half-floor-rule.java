import java.io.*;
import java.util.*;

public class Main {
    // Wrong: decides with the rule "a wave exists when no weight appears more than n / 2 times"
    // (integer division). For even n that is right. For odd n it misses one case: the lightest
    // weight may appear (n + 1) / 2 times, on all the even places, like 1 3 1 2 1. This code
    // prints -1 for the weights 1 1 1 2 3, though 1 3 1 2 1 is a wave.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StreamTokenizer st = new StreamTokenizer(br);
        st.nextToken();
        int t = (int) st.nval;
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            st.nextToken();
            int n = (int) st.nval;
            int[] s = new int[n];
            for (int i = 0; i < n; i++) {
                st.nextToken();
                s[i] = (int) st.nval;
            }
            Arrays.sort(s);
            int most = 0;
            for (int i = 0, j; i < n; i = j) {
                j = i;
                while (j < n && s[j] == s[i]) j++;
                most = Math.max(most, j - i);
            }
            if (most > n / 2) {
                out.append("-1\n");
                continue;
            }
            int m = (n + 1) / 2;
            for (int i = 0; i < n; i++) {
                if (i > 0) out.append(' ');
                out.append(i % 2 == 0 ? s[m - 1 - i / 2] : s[n - 1 - i / 2]);
            }
            out.append('\n');
        }
        System.out.print(out);
    }
}
