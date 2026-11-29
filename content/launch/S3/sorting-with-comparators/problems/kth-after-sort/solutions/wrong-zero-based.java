import java.io.*;
import java.util.*;

public class Main {
    // Bug: reads the answer at index k instead of k - 1. That is the (k + 1)-th cheapest, and for
    // k = n it runs past the end of the array.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StreamTokenizer st = new StreamTokenizer(br);
        st.nextToken();
        int n = (int) st.nval;
        st.nextToken();
        int q = (int) st.nval;
        int[] prices = new int[n];
        for (int i = 0; i < n; i++) {
            st.nextToken();
            prices[i] = (int) st.nval;
        }
        Arrays.sort(prices);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            st.nextToken();
            int k = (int) st.nval;
            out.append(prices[k]).append('\n');
        }
        System.out.print(out);
    }
}
