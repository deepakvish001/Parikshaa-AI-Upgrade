import java.io.*;
import java.util.*;

// Wrong: takes the first log's line only when its time is strictly earlier, so on equal times
// the line from the second log is written first.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        String[] a = new String[n];
        String[] b = new String[m];
        for (int k = 0; k < n; k++) a[k] = in.nextLine();
        for (int k = 0; k < m; k++) b[k] = in.nextLine();
        StringBuilder out = new StringBuilder();
        int i = 0, j = 0;
        while (i < n && j < m) {
            if (a[i].substring(0, 5).compareTo(b[j].substring(0, 5)) < 0) out.append(a[i++]).append('\n');
            else out.append(b[j++]).append('\n');
        }
        while (i < n) out.append(a[i++]).append('\n');
        while (j < m) out.append(b[j++]).append('\n');
        System.out.print(out);
    }
}

// Reads input fast. Make one with In in = new In(); then call in.next(), in.nextInt() or in.nextLong()
// for words and numbers, or in.nextLine() for one whole line.
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    String nextLine() throws IOException {
        st = null;
        return br.readLine();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
