import java.io.*;
import java.util.*;

// Wrong: keeps the key and the mask in int. A phrase of L notes needs 2 * L bits, up to 40, and
// (1 << (2 * L)) on an int shifts by (2 * L) % 32, so for L >= 16 the mask is wrong and different
// phrases get the same key.
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken()), L = Integer.parseInt(st.nextToken());
        String s = br.readLine().trim();
        int mask = (1 << (2 * L)) - 1;
        int key = 0;
        HashSet<Integer> seen = new HashSet<>(), twice = new HashSet<>();
        for (int i = 0; i < n; i++) {
            char c = s.charAt(i);
            int code = c == 'S' ? 0 : c == 'R' ? 1 : c == 'G' ? 2 : 3;
            key = ((key << 2) | code) & mask;
            if (i >= L - 1) {
                if (seen.contains(key)) twice.add(key);
                else seen.add(key);
            }
        }
        System.out.println(twice.size());
    }
}
