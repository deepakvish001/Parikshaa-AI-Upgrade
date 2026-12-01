import java.io.*;
import java.util.*;

public class Main {
    static int n, count = 0;
    static int[] room, p;
    static boolean[] used;
    static StringBuilder list = new StringBuilder();

    // Wrong: marks a receiver as used but never unmarks it after the call returns.
    // After the first way is found, those friends look "taken" forever, so most
    // later ways are never found.
    static void giveFrom(int i) {
        if (i > n) {
            for (int k = 1; k <= n; k++) {
                if (k > 1) list.append(' ');
                list.append(p[k]);
            }
            list.append('\n');
            count++;
            return;
        }
        for (int v = 1; v <= n; v++) {
            if (used[v] || v == i || v == room[i]) continue;
            p[i] = v;
            used[v] = true;
            giveFrom(i + 1);
        }
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        room = new int[n + 1];
        for (int k = 1; k <= n; k++) room[k] = Integer.parseInt(st.nextToken());
        p = new int[n + 1];
        used = new boolean[n + 1];
        giveFrom(1);
        System.out.print(count + "\n" + list);
    }
}
