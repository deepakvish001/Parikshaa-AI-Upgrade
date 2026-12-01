import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        final long DAY = 24 * 60;  // 1440 minutes in a day
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            String time = st.nextToken();
            long d = Long.parseLong(st.nextToken());
            long now = Long.parseLong(time.substring(0, 2)) * 60 + Long.parseLong(time.substring(3, 5));
            // Math.floorMod never returns a negative value for a positive divisor.
            long fixed = Math.floorMod(now + d, DAY);                          // viz: shift
            out.append(String.format("%02d:%02d", fixed / 60, fixed % 60)).append('\n'); // viz: answer
        }
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }
}
