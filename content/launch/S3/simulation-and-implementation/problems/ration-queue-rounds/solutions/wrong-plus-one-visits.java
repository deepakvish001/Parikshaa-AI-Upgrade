import java.io.*;
import java.util.*;

public class Main {
    // WRONG: counts the visits as need / k + 1. For an exact multiple (need = 10, k = 5)
    // that is 3 visits instead of 2, so that person finishes 1 round too late.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken());
        long k = Long.parseLong(st.nextToken());
        st = new StringTokenizer(br.readLine());
        long[] key = new long[n];
        for (int i = 0; i < n; i++) {
            long v = Long.parseLong(st.nextToken()) / k + 1;
            key[i] = (v << 20) | (i + 1);
        }
        Arrays.sort(key);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) out.append(' ');
            out.append(key[i] & ((1 << 20) - 1));
        }
        System.out.println(out);
    }
}
