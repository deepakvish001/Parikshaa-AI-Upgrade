import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken()), L = Integer.parseInt(st.nextToken());
        String s = br.readLine().trim();
        long mask = (1L << (2 * L)) - 1;   // keeps the last L notes: 2 * L bits, so long, not int
        long key = 0;
        HashSet<Long> seen = new HashSet<>(2 * n + 1), twice = new HashSet<>();
        for (int i = 0; i < n; i++) {
            char c = s.charAt(i);
            int code = c == 'S' ? 0 : c == 'R' ? 1 : c == 'G' ? 2 : 3;   // 2 bits per note
            key = ((key << 2) | code) & mask;   // slide: add note i, drop note i - L
            if (i >= L - 1) {   // the window s[i - L + 1 .. i] is full
                if (seen.contains(key)) {
                    twice.add(key);   // viz: again
                } else {
                    seen.add(key);   // viz: new
                }
            }
        }
        System.out.println(twice.size());
    }
}
