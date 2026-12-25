import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int w = in.nextInt(), low = in.nextInt(), high = in.nextInt(), rain = in.nextInt();
        boolean enough = w >= low;  // viz: lo
        boolean gentle = w <= high;  // viz: hi
        boolean dry = rain == 0;  // viz: wet
        System.out.println(enough && gentle && dry ? "YES" : "NO");  // viz: ans
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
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
