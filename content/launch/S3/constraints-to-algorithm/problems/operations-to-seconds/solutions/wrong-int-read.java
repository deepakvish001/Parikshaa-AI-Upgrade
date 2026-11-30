import java.io.*;
import java.util.*;

public class Main {
    // Bug: reads c as an int. Integer.parseInt throws on any c above 2147483647, so the program crashes.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < t; i++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            int c = Integer.parseInt(st.nextToken());
            int s = Integer.parseInt(st.nextToken());
            int full = c / s;
            if (c % s > 0) full++;
            out.append(full).append('\n');
        }
        System.out.print(out);
    }
}
