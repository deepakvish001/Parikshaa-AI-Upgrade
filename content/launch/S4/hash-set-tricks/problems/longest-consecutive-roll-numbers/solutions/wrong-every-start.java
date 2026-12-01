import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        HashSet<Integer> have = new HashSet<>(2 * n);
        for (int i = 0; i < n; i++) have.add(Integer.parseInt(st.nextToken()));
        int best = 0;
        // Mistake: walks up from every number, not only from run starts. One run of
        // length L costs L + (L - 1) + ... + 1 steps, about L * L / 2.
        for (int x : have) {
            int y = x;
            while (have.contains(y + 1)) y++;
            best = Math.max(best, y - x + 1);
        }
        System.out.println(best);
    }
}
