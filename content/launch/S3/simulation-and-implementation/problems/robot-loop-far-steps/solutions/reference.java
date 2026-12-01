import java.io.*;
import java.util.*;

public class Main {
    // Checklist: step t runs letter s[(t - 1) % m]; start on (0, 0); the string repeats forever.
    // State: px[i], py[i] = the cell after the first i letters, and the shift (dx, dy) of 1 pass.
    // After k steps: k / m full passes (a long: it reaches 10^18) and k % m more letters.
    // Dock: time t = j * m + i puts the robot on (px[i] + j*dx, py[i] + j*dy); try every i.

    // The number of full passes j >= 0 with j * (dx, dy) == (ox, oy), or -1.
    static long loopsTo(long ox, long oy, long dx, long dy) {
        if (dx == 0 && dy == 0) return (ox == 0 && oy == 0) ? 0 : -1;
        if (dx != 0) {
            if (ox % dx != 0) return -1;
            long j = ox / dx;
            return (j >= 0 && oy == j * dy) ? j : -1;
        }
        if (ox != 0 || oy % dy != 0) return -1;
        long j = oy / dy;
        return j >= 0 ? j : -1;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringTokenizer st = new StringTokenizer(br.readLine());
        int m = Integer.parseInt(st.nextToken());
        int q = Integer.parseInt(st.nextToken());
        String s = br.readLine().trim();
        long[] px = new long[m + 1], py = new long[m + 1];
        for (int i = 0; i < m; i++) {
            char c = s.charAt(i);
            px[i + 1] = px[i] + (c == 'R' ? 1 : c == 'L' ? -1 : 0);
            py[i + 1] = py[i] + (c == 'U' ? 1 : c == 'D' ? -1 : 0);
        }
        long dx = px[m], dy = py[m];
        StringBuilder sb = new StringBuilder();
        for (int idx = 0; idx < q; idx++) {
            long k = Long.parseLong(br.readLine().trim());
            long loops = k / m;
            int r = (int) (k % m);
            sb.append(loops * dx + px[r]).append(' ').append(loops * dy + py[r]).append('\n');   // viz: where
        }
        st = new StringTokenizer(br.readLine());
        long tx = Long.parseLong(st.nextToken()), ty = Long.parseLong(st.nextToken());
        long best = -1;
        for (int i = 0; i < m; i++) {
            long j = loopsTo(tx - px[i], ty - py[i], dx, dy);
            long t = j >= 0 ? j * m + i : -1;                                                      // viz: dock
            if (t != -1 && (best == -1 || t < best)) best = t;
        }
        sb.append(best).append('\n');
        System.out.print(sb);
    }
}
