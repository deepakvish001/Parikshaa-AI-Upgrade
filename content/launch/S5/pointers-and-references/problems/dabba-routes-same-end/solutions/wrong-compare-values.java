import java.io.*;
import java.util.*;

public class Main {
    // Wrong: finds both last stations correctly, but compares their area codes (the values)
    // instead of the stations themselves. Two different last stations with the same code say YES.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringBuilder all = new StringBuilder();
        String line;
        while ((line = br.readLine()) != null) all.append(line).append(' ');
        StringTokenizer st = new StringTokenizer(all.toString());
        int t = Integer.parseInt(st.nextToken());
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = Integer.parseInt(st.nextToken());
            int x = Integer.parseInt(st.nextToken());
            int y = Integer.parseInt(st.nextToken());
            int[] val = new int[n + 1];
            int[] nxt = new int[n + 1];
            for (int i = 1; i <= n; i++) val[i] = Integer.parseInt(st.nextToken());
            for (int i = 1; i <= n; i++) nxt[i] = Integer.parseInt(st.nextToken());
            while (nxt[x] != 0) x = nxt[x];
            while (nxt[y] != 0) y = nxt[y];
            out.append(val[x] == val[y] ? "YES" : "NO").append('\n');
        }
        System.out.print(out);
    }
}
