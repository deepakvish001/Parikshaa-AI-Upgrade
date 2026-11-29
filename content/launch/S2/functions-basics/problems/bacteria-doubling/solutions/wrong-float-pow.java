import java.io.*;
import java.util.*;

public class Main {
    // Wrong: uses Math.pow and a double. A double keeps only about 15-16 digits,
    // so a big s like 999999999999999999 is rounded and the printed count is off.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            long s = Long.parseLong(st.nextToken());
            int h = Integer.parseInt(st.nextToken());
            long cells = (long) (s * Math.pow(2, h));
            out.append(cells).append('\n');
        }
        System.out.print(out);
    }
}
