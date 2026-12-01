import java.io.*;
import java.util.*;

public class Main {
    // The contest template: a BufferedReader, 1 call per question, 1 StringBuilder printed once.
    // n reaches 2^63 - 1: keep it in long, and watch every sum and product you form.
    static long side(long n, int e) {
        // TODO: return the largest x with x^e <= n
        return 0;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int q = Integer.parseInt(br.readLine().trim());
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < q; i++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            long n = Long.parseLong(st.nextToken());
            int e = Integer.parseInt(st.nextToken());
            sb.append(side(n, e)).append('\n');
        }
        System.out.print(sb);
    }
}
