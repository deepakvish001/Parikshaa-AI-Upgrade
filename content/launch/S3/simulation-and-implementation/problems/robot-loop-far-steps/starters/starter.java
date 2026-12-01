import java.io.*;
import java.util.*;

public class Main {
    // The contest template: a BufferedReader, 1 StringBuilder printed once.
    // k reaches 10^18 and the dock is up to 10^12 away: keep positions and times in long.
    static StringBuilder sb = new StringBuilder();

    static void solve(int m, String s, long[] ks, long tx, long ty) {
        // TODO: for every k append "x y\n" (the cell after k steps), then the first time on (tx, ty) or -1
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringTokenizer st = new StringTokenizer(br.readLine());
        int m = Integer.parseInt(st.nextToken());
        int q = Integer.parseInt(st.nextToken());
        String s = br.readLine().trim();
        long[] ks = new long[q];
        for (int i = 0; i < q; i++) ks[i] = Long.parseLong(br.readLine().trim());
        st = new StringTokenizer(br.readLine());
        long tx = Long.parseLong(st.nextToken()), ty = Long.parseLong(st.nextToken());
        solve(m, s, ks, tx, ty);
        System.out.print(sb);
    }
}
