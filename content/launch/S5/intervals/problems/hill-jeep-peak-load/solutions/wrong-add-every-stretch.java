import java.io.*;
import java.util.*;

public class Main {
    // Slow: adds each group's passengers to every stretch it rides on, one by one.
    // Correct, but up to n * L = 4 * 10^4 * 10^5 = 4 * 10^9 additions.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StreamTokenizer st = new StreamTokenizer(br);
        st.nextToken();
        int n = (int) st.nval;
        st.nextToken();
        int L = (int) st.nval;
        long[] load = new long[L];
        for (int k = 0; k < n; k++) {
            st.nextToken();
            int c = (int) st.nval;
            st.nextToken();
            int a = (int) st.nval;
            st.nextToken();
            int b = (int) st.nval;
            for (int s = a; s < b; s++) load[s] += c;
        }
        long best = -1;
        int first = -1, times = 0;
        for (int s = 0; s < L; s++) {
            if (load[s] > best) { best = load[s]; first = s; times = 1; }
            else if (load[s] == best) times++;
        }
        System.out.println(best + " " + first + " " + times);
    }
}
