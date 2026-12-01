import java.io.*;
import java.util.*;

public class Main {
    // Checklist: free at time 0; when free, take the waiting parcel that arrived earliest, belt 1
    // first on a tie; if nothing has arrived, stay idle until the next arrival; packing takes s.
    // Each belt is in arrival order, so the next parcel is always the earlier of the 2 fronts: a
    // merge with 2 pointers. Times reach about 10^17, so every time is a long.
    static int n1, n2;
    static long[] arr1, size1, arr2, size2;

    // Is the next parcel belt 1's front? Ties go to belt 1.
    static boolean belt1Next(int i, int j) {
        if (i == n1) return false;
        return j == n2 || arr1[i] <= arr2[j];
    }

    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        n1 = (int) readLong(in);
        n2 = (int) readLong(in);
        arr1 = new long[n1]; size1 = new long[n1]; arr2 = new long[n2]; size2 = new long[n2];
        long t = 0;
        for (int i = 0; i < n1; i++) { t += readLong(in); arr1[i] = t; size1[i] = readLong(in); }
        t = 0;
        for (int j = 0; j < n2; j++) { t += readLong(in); arr2[j] = t; size2[j] = readLong(in); }
        long[] fin1 = new long[n1], fin2 = new long[n2];
        int i = 0, j = 0;
        long cur = 0, longest = 0;
        while (i < n1 || j < n2) {
            int belt = belt1Next(i, j) ? 1 : 2;
            long arrive = belt == 1 ? arr1[i] : arr2[j];
            long size = belt == 1 ? size1[i] : size2[j];
            long start = Math.max(cur, arrive);
            long idle = start - cur;
            longest = Math.max(longest, idle);
            cur = start + size;                                          // viz: pack
            if (belt == 1) fin1[i++] = cur;
            else fin2[j++] = cur;
        }
        StringBuilder sb = new StringBuilder();
        for (long f : fin1) sb.append(f).append('\n');
        for (long f : fin2) sb.append(f).append('\n');
        sb.append(longest).append('\n');                                 // viz: done
        System.out.print(sb);
    }

    static long readLong(DataInputStream in) throws IOException {
        int b = in.read();
        while (b < '0' || b > '9') b = in.read();
        long r = 0;
        while (b >= '0' && b <= '9') {
            r = r * 10 + (b - '0');
            b = in.read();
        }
        return r;
    }
}
