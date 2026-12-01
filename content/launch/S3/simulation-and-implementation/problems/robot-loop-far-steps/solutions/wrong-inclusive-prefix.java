import java.io.*;
import java.util.*;

public class Main {
    // Wrong on purpose: the prefix array is built "inclusive", pre[i] = the cell after letters
    // 0..i, and then read as if pre[r] were the cell after r letters. Every remainder is 1 letter
    // too far, and k % m == 0 gives the first letter's cell instead of the pass's start.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringTokenizer st = new StringTokenizer(br.readLine());
        int m = Integer.parseInt(st.nextToken());
        int q = Integer.parseInt(st.nextToken());
        String s = br.readLine().trim();
        long[] px = new long[m], py = new long[m];
        long x = 0, y = 0;
        for (int i = 0; i < m; i++) {
            char c = s.charAt(i);
            x += c == 'R' ? 1 : c == 'L' ? -1 : 0;
            y += c == 'U' ? 1 : c == 'D' ? -1 : 0;
            px[i] = x;
            py[i] = y;
        }
        long dx = x, dy = y;
        StringBuilder sb = new StringBuilder();
        for (int idx = 0; idx < q; idx++) {
            long k = Long.parseLong(br.readLine().trim());
            long loops = k / m;
            int r = (int) (k % m);
            sb.append(loops * dx + px[r]).append(' ').append(loops * dy + py[r]).append('\n');
        }
        st = new StringTokenizer(br.readLine());
        long tx = Long.parseLong(st.nextToken()), ty = Long.parseLong(st.nextToken());
        long best = -1;
        for (int i = 0; i < m; i++) {
            long ox = tx - px[i], oy = ty - py[i], j;
            if (dx == 0 && dy == 0) j = (ox == 0 && oy == 0) ? 0 : -1;
            else if (dx != 0) j = (ox % dx == 0 && ox / dx >= 0 && oy == ox / dx * dy) ? ox / dx : -1;
            else j = (ox == 0 && oy % dy == 0 && oy / dy >= 0) ? oy / dy : -1;
            if (j >= 0 && (best == -1 || j * m + i < best)) best = j * m + i;
        }
        sb.append(best).append('\n');
        System.out.print(sb);
    }
}
