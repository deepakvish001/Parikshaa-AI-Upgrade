import java.io.*;
import java.util.*;

public class Main {
    // Wrong: the helper takes the two amounts as long parameters. Java copies them in, the method
    // swaps its own copies, and the caller's a and b never change: every "S" day is lost.
    static void swapGullaks(long a, long b) {
        long temp = a;
        a = b;
        b = temp;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st;
        StringBuilder all = new StringBuilder();
        String line;
        while ((line = br.readLine()) != null) all.append(line).append(' ');
        st = new StringTokenizer(all.toString());
        int t = Integer.parseInt(st.nextToken());
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long a = Long.parseLong(st.nextToken());
            long b = Long.parseLong(st.nextToken());
            int m = Integer.parseInt(st.nextToken());
            for (int i = 0; i < m; i++) {
                String c = st.nextToken();
                if (c.equals("S")) {
                    swapGullaks(a, b);
                } else {
                    long x = Long.parseLong(st.nextToken());
                    if (c.equals("A")) a += x;
                    else b += x;
                }
            }
            out.append(a).append(' ').append(b).append('\n');
        }
        System.out.print(out);
    }
}
