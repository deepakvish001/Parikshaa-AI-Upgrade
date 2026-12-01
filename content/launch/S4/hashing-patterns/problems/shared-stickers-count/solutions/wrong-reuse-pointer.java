import java.io.*;
import java.util.*;

// Mistake: sorts both lists and walks them together, but on equal ids it moves only Riya's
// pointer. Kabir's sticker stays and is used again for Riya's next copy of the same id.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long[] a = new long[n], b = new long[m];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        for (int j = 0; j < m; j++) b[j] = in.nextLong();
        Arrays.sort(a);
        Arrays.sort(b);
        int i = 0, j = 0, pages = 0;
        while (i < n && j < m) {
            if (a[i] == b[j]) {
                pages++;
                i++;
            } else if (a[i] < b[j]) {
                i++;
            } else {
                j++;
            }
        }
        System.out.println(pages);
    }
}

class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
