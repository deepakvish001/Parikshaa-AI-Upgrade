import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        String s = br.readLine().trim();
        // Mistake: an int[] uses the equals and hashCode of Object, which compare the array
        // object itself, not its contents. A new int[]{x, y} is never "contained", so the
        // program never sees a revisit and prints -1.
        HashSet<int[]> seen = new HashSet<>();
        int x = 0, y = 0;
        seen.add(new int[]{x, y});
        int ans = -1;
        for (int i = 0; i < n; i++) {
            char c = s.charAt(i);
            if (c == 'U') y++;
            else if (c == 'D') y--;
            else if (c == 'L') x--;
            else x++;
            int[] p = new int[]{x, y};
            if (seen.contains(p)) {
                ans = i + 1;
                break;
            }
            seen.add(p);
        }
        System.out.println(ans);
    }
}
