import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br;
    static StringTokenizer st;

    static String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    static void solve(int x, int y, StringBuilder out) {
        // TODO: append "NO\n", or "YES\n" and a string of x 'a' and y 'b' with no equal neighbours
    }

    public static void main(String[] args) throws IOException {
        br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int t = Integer.parseInt(next());
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int x = Integer.parseInt(next()), y = Integer.parseInt(next());
            solve(x, y, out);
        }
        System.out.print(out);
    }
}
