import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken()), m = Integer.parseInt(st.nextToken());
        // long arrays: a[i] * b[j] is then computed in long. With int arrays it would overflow
        // first and only then be stored in a long.
        long[] a = new long[n], b = new long[m];
        st = new StringTokenizer(br.readLine());
        for (int i = 0; i < n; i++) a[i] = Long.parseLong(st.nextToken());
        st = new StringTokenizer(br.readLine());
        for (int j = 0; j < m; j++) b[j] = Long.parseLong(st.nextToken());
        StringBuilder out = new StringBuilder(n * m * 14 + 16);
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < m; j++) {
                long v = a[i] * b[j];
                if (j > 0) out.append(' ');
                out.append(v);                                                 // viz: cell
            }
            out.append('\n');                                                  // viz: row
        }
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out), 1 << 16));
        pw.print(out);
        pw.flush();
    }
}
