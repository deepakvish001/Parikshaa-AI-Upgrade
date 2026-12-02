import java.io.*;
import java.util.*;

// Tempting: count the bad places, and for the single bad place i check only the neighbours:
// removing i is fine if a[i - 1] < a[i + 1], removing i + 1 is fine if a[i] < a[i + 2]. But it
// writes those checks with "i - 1 >= 0 &&" and "i + 2 < n &&", so when the bad place touches the
// first or the last reading, where nothing is on the other side and the removal is always fine,
// it says no.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        int badCount = 0, b = -1;
        for (int i = 0; i + 1 < n; i++) {
            if (a[i] >= a[i + 1]) {
                badCount++;
                if (b == -1) b = i;
            }
        }
        String out;
        if (badCount == 0) out = "YES 1";
        else if (badCount >= 2) out = "NO";
        else if (b - 1 >= 0 && a[b - 1] < a[b + 1]) out = "YES " + (b + 1);
        else if (b + 2 < n && a[b] < a[b + 2]) out = "YES " + (b + 2);
        else out = "NO";
        System.out.println(out);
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
