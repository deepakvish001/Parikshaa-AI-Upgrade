import java.io.*;
import java.util.*;

public class Main {
    // The contest template: a BufferedReader, 1 StringBuilder printed once.
    // Times reach about 10^17: keep every time in long.
    static StringBuilder sb = new StringBuilder();

    static void solve(long[] d1, long[] s1, long[] d2, long[] s2) {
        // TODO: append every finish time (belt 1, then belt 2) and the longest idle stretch, 1 per line
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n1 = Integer.parseInt(st.nextToken()), n2 = Integer.parseInt(st.nextToken());
        long[] d1 = new long[n1], s1 = new long[n1], d2 = new long[n2], s2 = new long[n2];
        for (int i = 0; i < n1; i++) {
            st = new StringTokenizer(br.readLine());
            d1[i] = Long.parseLong(st.nextToken());
            s1[i] = Long.parseLong(st.nextToken());
        }
        for (int j = 0; j < n2; j++) {
            st = new StringTokenizer(br.readLine());
            d2[j] = Long.parseLong(st.nextToken());
            s2[j] = Long.parseLong(st.nextToken());
        }
        solve(d1, s1, d2, s2);
        System.out.print(sb);
    }
}
