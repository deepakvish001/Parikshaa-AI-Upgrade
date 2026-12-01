import java.io.*;
import java.util.*;

// WRONG: answers steps(r) - steps(l), which covers days l+1..r: day l itself is lost.
// It only gives the right total when day l is a rest day with 0 steps.
public class Main {
    static long[] pre = new long[8];
    static long week;

    static long upto(long x) {
        return (x / 7) * week + pre[(int) (x % 7)];
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringTokenizer st = new StringTokenizer(br.readLine());
        for (int j = 0; j < 7; j++) pre[j + 1] = pre[j] + Long.parseLong(st.nextToken());
        week = pre[7];
        int q = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int qi = 0; qi < q; qi++) {
            st = new StringTokenizer(br.readLine());
            long l = Long.parseLong(st.nextToken());
            long r = Long.parseLong(st.nextToken());
            out.append(upto(r) - upto(l)).append('\n');
        }
        System.out.print(out);
    }
}
