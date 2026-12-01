import java.io.*;
import java.util.*;

// WRONG: forgets that an odd n can never be split equally and prints |r - g| / 2 anyway.
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringTokenizer st = new StringTokenizer(br.readLine());
        int t = Integer.parseInt(st.nextToken());
        StringBuilder out = new StringBuilder();
        for (int tc = 0; tc < t; tc++) {
            int n = Integer.parseInt(br.readLine().trim());
            String s = br.readLine().trim();
            int r = 0;
            for (int i = 0; i < n; i++) if (s.charAt(i) == 'R') r++;
            out.append(Math.abs(r - (n - r)) / 2).append('\n');
        }
        System.out.print(out);
    }
}
