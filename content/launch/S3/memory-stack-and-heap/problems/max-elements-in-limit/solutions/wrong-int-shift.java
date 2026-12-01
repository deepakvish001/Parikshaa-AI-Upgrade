import java.io.*;
import java.util.*;

public class Main {
    // Bug: m << 20 is an int shift. It is fine up to M = 2047 and wrong from M = 2048 on,
    // even though the result is stored in a long.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int q = 0; q < t; q++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            int m = Integer.parseInt(st.nextToken());
            String type = st.nextToken();
            int size = type.equals("char") ? 1 : type.equals("int") ? 4 : 8;
            long total = m << 20;
            out.append(total / size).append('\n');
        }
        System.out.print(out);
    }
}
