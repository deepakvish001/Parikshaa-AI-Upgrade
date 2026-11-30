import java.io.*;
import java.util.*;

public class Main {
    // Bug: fills the depths from node n down to node 2. A parent has a smaller number,
    // so its depth is still 0 when the child reads it, and most answers are too small.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        int[] par = new int[n + 1];
        String line = br.readLine();
        StringTokenizer st = new StringTokenizer(line == null ? "" : line);
        for (int i = 2; i <= n; i++) par[i] = Integer.parseInt(st.nextToken());
        int[] depth = new int[n + 1];
        for (int i = n; i >= 2; i--) depth[i] = depth[par[i]] + 1;
        StringBuilder out = new StringBuilder();
        for (int i = 1; i <= n; i++) out.append(depth[i]).append(i == n ? '\n' : ' ');
        System.out.print(out);
    }
}
