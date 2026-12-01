import java.io.*;
import java.util.*;

public class Main {
    // Bug: keeps the number of balanced stretches in an int. When odd and even readings
    // alternate, 2 * 10^5 readings give about 10^10 balanced stretches, and the int wraps around.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        HashMap<Integer, Integer> cnt = new HashMap<>();
        cnt.put(0, 1);
        int bal = 0;
        int ans = 0;
        for (int i = 1; i <= n; i++) {
            bal += (in.nextLong() % 2 != 0) ? 1 : -1;
            int c = cnt.getOrDefault(bal, 0);
            ans += c;
            cnt.put(bal, c + 1);
        }
        System.out.println(ans);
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
