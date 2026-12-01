import java.io.*;
import java.util.*;

public class Main {
    // Bug: k is read as an int. Integer.parseInt throws for any k above 2147483647, so the program crashes.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken());
        int k = Integer.parseInt(st.nextToken());
        st = new StringTokenizer(br.readLine());
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = Long.parseLong(st.nextToken());
        int r = k % n;
        StringBuilder out = new StringBuilder();
        for (int j = 0; j < n; j++) {
            if (j > 0) out.append(' ');
            out.append(a[(r + j) % n]);
        }
        System.out.println(out);
    }
}
