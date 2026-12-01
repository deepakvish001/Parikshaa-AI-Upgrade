import java.io.*;

public class Main {
    // Bug: only looks for a gap among 1..n. When every roll 1..n is present it prints 0
    // instead of n + 1.
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int n = (int) in.nval;
        boolean[] seen = new boolean[1000001];
        for (int i = 0; i < n; i++) {
            in.nextToken();
            seen[(int) in.nval] = true;
        }
        int ans = 0;
        for (int c = 1; c <= n; c++) {
            if (!seen[c]) {
                ans = c;
                break;
            }
        }
        System.out.println(ans);
    }
}
