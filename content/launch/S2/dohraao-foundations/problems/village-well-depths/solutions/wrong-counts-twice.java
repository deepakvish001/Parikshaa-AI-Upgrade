import java.io.*;
import java.util.*;

public class Main {
    // Wrong: counts every depth first, then for each well adds the partners anywhere in the list
    // (leaving the well itself out). Pair (i, j) is found from i and again from j: twice.
    static int[] cnt = new int[1000001];

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StreamTokenizer in = new StreamTokenizer(br);
        in.nextToken();
        int t = (int) in.nval;
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            in.nextToken();
            int n = (int) in.nval;
            in.nextToken();
            long d = (long) in.nval;
            int[] depths = new int[n];
            for (int k = 0; k < n; k++) {
                in.nextToken();
                depths[k] = (int) in.nval;
                cnt[depths[k]]++;
            }
            long total = 0;
            for (int k = 0; k < n; k++) {
                long need = d - depths[k];
                if (need >= 0 && need <= 1000000) {
                    total += cnt[(int) need];
                    if (need == depths[k]) total--;
                }
            }
            out.append(total).append('\n');
            for (int k = 0; k < n; k++) cnt[depths[k]] = 0;
        }
        System.out.print(out);
    }
}
