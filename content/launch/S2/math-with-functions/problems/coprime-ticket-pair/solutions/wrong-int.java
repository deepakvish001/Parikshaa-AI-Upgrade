import java.io.*;
import java.util.*;

public class Main {
    // Wrong: keeps the ticket numbers in int. A number above 2147483647
    // does not fit, and reading it with Integer.parseInt crashes.
    static int gcdOf(int a, int b) {
        while (b != 0) {
            int r = a % b;
            a = b;
            b = r;
        }
        return a;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            int a = Integer.parseInt(st.nextToken()), b = Integer.parseInt(st.nextToken());
            out.append(gcdOf(a, b) == 1 ? "YES" : "NO").append('\n');
        }
        System.out.print(out);
    }
}
