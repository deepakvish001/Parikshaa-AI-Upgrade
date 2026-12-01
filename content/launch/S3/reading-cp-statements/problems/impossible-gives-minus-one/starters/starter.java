import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br;
    static StringTokenizer st;

    static String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    static void solve(PrintWriter out) throws IOException {
        // TODO: read x and k with next(); print the fewest coins of 2 and k that make exactly x, or -1
    }

    public static void main(String[] args) throws IOException {
        br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        PrintWriter out = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out), 1 << 16));
        int t = Integer.parseInt(next());
        while (t-- > 0) solve(out);
        out.flush();
    }
}
