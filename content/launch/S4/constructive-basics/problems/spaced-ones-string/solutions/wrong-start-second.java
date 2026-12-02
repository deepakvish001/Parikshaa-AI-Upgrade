import java.io.*;
import java.util.*;

// Mistake: fills from slot 2 ("01" repeated) with the right bound. For odd n and k = (n + 1) / 2
// the last scooter would need slot n + 1, so cutting the row to n slots loses it: 0101 has
// only 2 scooters where 3 were asked for in 5 slots.
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int t = Integer.parseInt(st.nextToken());
        StringBuilder out = new StringBuilder();
        for (int c = 0; c < t; c++) {
            st = new StringTokenizer(br.readLine());
            int n = Integer.parseInt(st.nextToken()), k = Integer.parseInt(st.nextToken());
            if (k > (n + 1) / 2) {
                out.append("-1\n");
                continue;
            }
            StringBuilder row = new StringBuilder();
            for (int j = 0; j < k; j++) row.append("01");
            while (row.length() < n) row.append('0');
            out.append(row, 0, n).append('\n');
        }
        System.out.print(out);
    }
}
