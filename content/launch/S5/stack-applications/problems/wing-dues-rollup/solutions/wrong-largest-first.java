import java.io.*;
import java.util.*;

public class Main {
    // Wrong: each frame walks its juniors from the LAST one (the largest number) down to
    // the first. The totals are right, but juniors report in decreasing order.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        int[] par = new int[n + 1];
        List<List<Integer>> kids = new ArrayList<>();
        for (int v = 0; v <= n; v++) kids.add(new ArrayList<>());
        StringTokenizer tk = new StringTokenizer(br.readLine());
        for (int i = 2; i <= n; i++) {
            par[i] = Integer.parseInt(tk.nextToken());
            kids.get(par[i]).add(i);
        }
        long[] tot = new long[n + 1];
        tk = new StringTokenizer(br.readLine());
        for (int i = 1; i <= n; i++) tot[i] = Long.parseLong(tk.nextToken());
        int[] sv = new int[n], sk = new int[n];
        int sz = 0;
        sv[sz] = 1;
        sk[sz] = kids.get(1).size() - 1;
        sz++;
        StringBuilder out = new StringBuilder();
        while (sz > 0) {
            int v = sv[sz - 1], k = sk[sz - 1];
            if (k >= 0) {
                sk[sz - 1] = k - 1;
                int c = kids.get(v).get(k);
                sv[sz] = c;
                sk[sz] = kids.get(c).size() - 1;
                sz++;
            } else {
                sz--;
                out.append(v).append(' ').append(tot[v]).append('\n');
                if (v != 1) tot[par[v]] += tot[v];
            }
        }
        System.out.print(out);
    }
}
