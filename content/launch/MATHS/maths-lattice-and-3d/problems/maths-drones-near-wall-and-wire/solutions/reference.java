import java.io.*;
import java.util.*;

public class Main {
    static int firstAbove(long[] sorted, long value) {
        int low = 0, high = sorted.length;
        while (low < high) {
            int mid = (low + high) / 2;
            if (sorted[mid] <= value) low = mid + 1;
            else high = mid;
        }
        return low;
    }

    // drones[i] = {x, y, z}; a query is {kind, d, r} (d is 0 for kind 2). Return one count per query.
    static int[] countNear(long[][] drones, long[] normal, long[] wire, long[][] queries) {
        long a = normal[0], b = normal[1], c = normal[2];
        long ux = wire[3], uy = wire[4], uz = wire[5];
        long[] walls = new long[drones.length];
        long[] ropes = new long[drones.length];
        for (int m = 0; m < drones.length; m++) {
            long[] p = drones[m];
            walls[m] = a * p[0] + b * p[1] + c * p[2];
            long i = p[0] - wire[0], j = p[1] - wire[1], k = p[2] - wire[2];
            long s = j * uz - k * uy, t = k * ux - i * uz, w = i * uy - j * ux;
            ropes[m] = s * s + t * t + w * w;
        }
        Arrays.sort(walls);
        Arrays.sort(ropes);
        long sizeWall = a * a + b * b + c * c;
        long sizeWire = ux * ux + uy * uy + uz * uz;
        int[] answer = new int[queries.length];
        for (int m = 0; m < queries.length; m++) {
            long kind = queries[m][0], d = queries[m][1], r = queries[m][2];
            int found;
            if (kind == 1) {
                long limit = r * r * sizeWall;
                long reach = (long) Math.sqrt((double) limit);
                while (reach * reach > limit) reach--;
                while ((reach + 1) * (reach + 1) <= limit) reach++;
                found = firstAbove(walls, d + reach) - firstAbove(walls, d - reach - 1);
            } else {
                found = firstAbove(ropes, r * r * sizeWire);
            }
            answer[m] = found;  // viz: ask
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long[] normal = new long[3];
        for (int i = 0; i < 3; i++) normal[i] = in.nextLong();
        long[] wire = new long[6];
        for (int i = 0; i < 6; i++) wire[i] = in.nextLong();
        long[][] drones = new long[n][3];
        for (long[] p : drones) for (int i = 0; i < 3; i++) p[i] = in.nextLong();
        long[][] queries = new long[q][3];
        for (long[] ask : queries) {
            ask[0] = in.nextLong();
            if (ask[0] == 1) ask[1] = in.nextLong();
            ask[2] = in.nextLong();
        }
        StringBuilder out = new StringBuilder();
        for (int v : countNear(drones, normal, wire, queries)) out.append(v).append('\n');
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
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
