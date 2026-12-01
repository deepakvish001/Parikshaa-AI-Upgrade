import java.io.*;
import java.util.*;

public class Main {
    // WRONG: treats the second g as still green (p <= g). At second g the light is already
    // yellow, so a car arriving exactly then must wait.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringTokenizer st = new StringTokenizer(br.readLine());
        long g = Long.parseLong(st.nextToken()), y = Long.parseLong(st.nextToken()), r = Long.parseLong(st.nextToken());
        int q = Integer.parseInt(st.nextToken());
        long cycle = g + y + r;
        st = new StringTokenizer(br.readLine());
        StringBuilder out = new StringBuilder();
        for (int j = 0; j < q; j++) {
            long p = Long.parseLong(st.nextToken()) % cycle;
            out.append(p <= g ? 0 : cycle - p).append('\n');
        }
        System.out.print(out);
    }
}
