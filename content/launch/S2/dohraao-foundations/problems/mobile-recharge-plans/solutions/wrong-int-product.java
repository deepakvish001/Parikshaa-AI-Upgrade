import java.io.*;
import java.util.*;

public class Main {
    // Wrong: does the arithmetic in int. need + days - 1 and times * price both pass 2^31 - 1,
    // wrap around to negative numbers, and a negative "cost" looks cheaper than any real one.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int k = Integer.parseInt(st.nextToken()), t = Integer.parseInt(st.nextToken());
        int[] prices = new int[k], days = new int[k];
        for (int p = 0; p < k; p++) {
            st = new StringTokenizer(br.readLine());
            prices[p] = Integer.parseInt(st.nextToken());
            days[p] = Integer.parseInt(st.nextToken());
        }
        StringBuilder out = new StringBuilder();
        for (int q = 0; q < t; q++) {
            st = new StringTokenizer(br.readLine());
            int budget = Integer.parseInt(st.nextToken()), need = Integer.parseInt(st.nextToken());
            int best = -1;
            boolean found = false;
            for (int p = 0; p < k; p++) {
                int cost = ((need + days[p] - 1) / days[p]) * prices[p];
                if (cost <= budget && (!found || cost < best)) {
                    best = cost;
                    found = true;
                }
            }
            out.append(found ? Integer.toString(best) : "NONE").append('\n');
        }
        System.out.print(out);
    }
}
