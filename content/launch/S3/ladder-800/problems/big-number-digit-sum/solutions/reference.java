import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            // up to 10^5 digits: keep it as a String, never Long.parseLong
            String num = st.nextToken();
            int k = Integer.parseInt(st.nextToken());
            long s = 0;
            for (int i = 0; i < num.length(); i++) s += num.charAt(i) - '0'; // viz: sum
            int r = (int) (s % k);
            int steps = Math.min(r, k - r);
            out.append(steps).append('\n');                                    // viz: answer
        }
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }
}
