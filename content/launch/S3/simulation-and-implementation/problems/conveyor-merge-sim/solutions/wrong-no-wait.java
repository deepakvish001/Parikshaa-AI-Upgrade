import java.io.*;
import java.util.*;

public class Main {
    // Wrong on purpose: the order of parcels is right, but the clock never jumps forward to an
    // arrival. Each parcel "finishes" at cur + s even if it arrived after cur, so the station
    // packs parcels before they arrive, and it is never idle.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n1 = Integer.parseInt(st.nextToken()), n2 = Integer.parseInt(st.nextToken());
        long[] a1 = new long[n1], s1 = new long[n1], a2 = new long[n2], s2 = new long[n2];
        long t = 0;
        for (int i = 0; i < n1; i++) {
            st = new StringTokenizer(br.readLine());
            t += Long.parseLong(st.nextToken());
            a1[i] = t;
            s1[i] = Long.parseLong(st.nextToken());
        }
        t = 0;
        for (int j = 0; j < n2; j++) {
            st = new StringTokenizer(br.readLine());
            t += Long.parseLong(st.nextToken());
            a2[j] = t;
            s2[j] = Long.parseLong(st.nextToken());
        }
        long[] f1 = new long[n1], f2 = new long[n2];
        int i = 0, j = 0;
        long cur = 0, longest = 0;
        while (i < n1 || j < n2) {
            boolean one = i < n1 && (j == n2 || a1[i] <= a2[j]);
            cur += one ? s1[i] : s2[j];
            if (one) f1[i++] = cur;
            else f2[j++] = cur;
        }
        StringBuilder sb = new StringBuilder();
        for (long f : f1) sb.append(f).append('\n');
        for (long f : f2) sb.append(f).append('\n');
        sb.append(longest).append('\n');
        System.out.print(sb);
    }
}
