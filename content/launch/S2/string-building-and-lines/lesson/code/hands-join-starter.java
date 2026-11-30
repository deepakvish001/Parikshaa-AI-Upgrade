import java.io.*;
import java.util.*;

public class Main {
    // The numbers from the last to the first, one space between them, none at the end.
    static String joinReversed(long[] a) {
        StringBuilder sb = new StringBuilder();
        // TODO: append a[i] from i = a.length - 1 down to 0, with spaces between
        return sb.toString();
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = Long.parseLong(st.nextToken());
        System.out.println(joinReversed(a));
    }
}
