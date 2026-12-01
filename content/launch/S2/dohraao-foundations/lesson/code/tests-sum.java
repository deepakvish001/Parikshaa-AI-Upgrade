import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br;
    static StringBuilder out = new StringBuilder();

    static void solve() throws IOException {
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        long sum = 0;                    // fresh for every test case
        int evens = 0;
        for (int i = 0; i < n; i++) {
            long x = Long.parseLong(st.nextToken());
            sum += x;
            if (x % 2 == 0) evens++;     // % 2 == 0 is safe for negatives too
        }
        out.append(sum).append(' ').append(evens).append('\n');
    }

    public static void main(String[] args) throws IOException {
        br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        while (t-- > 0) solve();
        System.out.print(out);
    }
}
