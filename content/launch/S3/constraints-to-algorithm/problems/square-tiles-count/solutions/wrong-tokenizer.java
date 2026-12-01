import java.io.*;

public class Main {
    // Bug: StreamTokenizer reads every number as a double, so n = 10^18 - 1 arrives as 10^18.
    // The square root code after it is exact, but it gets the wrong n.
    public static void main(String[] args) throws IOException {
        StreamTokenizer st = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in), 1 << 16));
        st.nextToken();
        int t = (int) st.nval;
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < t; i++) {
            st.nextToken();
            long n = (long) st.nval;
            long r = (long) Math.sqrt((double) n);
            while (r * r > n) r--;
            while ((r + 1) * (r + 1) <= n) r++;
            out.append(r).append('\n');
        }
        System.out.print(out);
    }
}
