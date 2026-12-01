import java.io.*;
import java.util.*;

public class Main {
    // Bug: out.append(v + ' ') looks like "the value and a space", but v is a long and ' ' is a
    // char, so + adds the number 32 to v. 1800 is printed as 1832, with no space after it, and
    // all the cells of a row run together.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken()), m = Integer.parseInt(st.nextToken());
        long[] a = new long[n], b = new long[m];
        st = new StringTokenizer(br.readLine());
        for (int i = 0; i < n; i++) a[i] = Long.parseLong(st.nextToken());
        st = new StringTokenizer(br.readLine());
        for (int j = 0; j < m; j++) b[j] = Long.parseLong(st.nextToken());
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < m; j++) {
                long v = a[i] * b[j];
                out.append(v + ' ');
            }
            out.append('\n');
        }
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }
}
