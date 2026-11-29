import java.io.*;
import java.util.*;

public class Main {
    // Bug: j starts at i and k starts at j, so one item can be used twice or 3 times.
    // With prices 2 and 4 and T = 8, the "hamper" 2 + 2 + 4 uses the same item twice.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StreamTokenizer st = new StreamTokenizer(br);
        st.nextToken();
        int n = (int) st.nval;
        st.nextToken();
        int t = (int) st.nval;
        int[] a = new int[n];
        for (int i = 0; i < n; i++) {
            st.nextToken();
            a[i] = (int) st.nval;
        }
        long count = 0;
        for (int i = 0; i < n; i++)
            for (int j = i; j < n; j++)
                for (int k = j; k < n; k++)
                    if (a[i] + a[j] + a[k] == t) count++;
        System.out.print(count + "\n");
    }
}
