import java.io.*;
import java.util.*;

// Mistake: the marks go up to 100, but the count array has only 100 boxes (0..99).
// The first mark of 100 writes cnt[100] and Java throws ArrayIndexOutOfBoundsException.
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        int[] cnt = new int[100];
        for (int i = 0; i < n; i++) cnt[Integer.parseInt(st.nextToken())]++;
        StringBuilder sb = new StringBuilder();
        boolean first = true;
        for (int v = 0; v < 100; v++) {
            for (int t = 0; t < cnt[v]; t++) {
                if (!first) sb.append(' ');
                sb.append(v);
                first = false;
            }
        }
        System.out.println(sb);
    }
}
