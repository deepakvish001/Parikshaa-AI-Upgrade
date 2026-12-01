import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        String s = br.readLine().trim();
        final int OFF = 200000, M = 400001;
        HashSet<Long> seen = new HashSet<>(2 * (n + 1));
        int x = 0, y = 0;
        // Mistake: no (long) cast. (x + OFF) * M is computed in 32-bit int and wraps around
        // before it is stored in the long, so 2 different cells can get the same key.
        seen.add((long) ((x + OFF) * M + (y + OFF)));
        for (int i = 0; i < n; i++) {
            char c = s.charAt(i);
            if (c == 'U') y++;
            else if (c == 'D') y--;
            else if (c == 'L') x--;
            else x++;
            long key = (x + OFF) * M + (y + OFF);
            seen.add(key);
        }
        System.out.println(seen.size());
    }
}
