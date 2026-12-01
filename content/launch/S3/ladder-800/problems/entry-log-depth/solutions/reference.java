import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int tc = 0; tc < t; tc++) {
            br.readLine();
            String s = br.readLine().trim();
            // Local variables: a fresh low and high for every log.
            int cur = 0, low = 0, high = 0;
            for (int i = 0; i < s.length(); i++) {
                cur += s.charAt(i) == '+' ? 1 : -1;
                if (cur < low) {
                    low = cur;                                                 // viz: low
                }
                if (cur > high) {
                    high = cur;                                                // viz: high
                }
            }
            int start = -low;
            out.append(start).append(' ').append(start + high).append('\n');   // viz: answer
        }
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }
}
