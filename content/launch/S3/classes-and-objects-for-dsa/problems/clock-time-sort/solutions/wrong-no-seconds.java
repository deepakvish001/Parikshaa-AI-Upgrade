import java.io.*;
import java.util.*;

public class Main {
    // Bug: compareTo looks at the hours and the minutes but forgets the seconds, so 12:0:1 and
    // 12:0:0 count as equal and keep their input order.
    static class Time implements Comparable<Time> {
        int h, m, s;

        Time(int h, int m, int s) {
            this.h = h;
            this.m = m;
            this.s = s;
        }

        public int compareTo(Time o) {
            if (h != o.h) return Integer.compare(h, o.h);
            return Integer.compare(m, o.m);
        }
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int n = Integer.parseInt(br.readLine().trim());
        Time[] t = new Time[n];
        for (int i = 0; i < n; i++) {
            String[] p = br.readLine().trim().split(":");
            t[i] = new Time(Integer.parseInt(p[0]), Integer.parseInt(p[1]), Integer.parseInt(p[2]));
        }
        Arrays.sort(t);
        StringBuilder out = new StringBuilder();
        for (Time x : t) out.append(String.format("%02d:%02d:%02d%n", x.h, x.m, x.s));
        System.out.print(out);
    }
}
