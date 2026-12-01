import java.io.*;
import java.util.*;

public class Main {
    // Half-degrees: the minute hand is at 12 * mm, the hour hand at 60 * (hh % 12) + mm.
    static int halfAngle(int hh, int mm) {
        int d = Math.abs(60 * (hh % 12) + mm - 12 * mm);
        return Math.min(d, 720 - d);
    }

    // Exact text for x half-degrees: "97" or "97.5".
    static String show(int x) {
        return (x / 2) + (x % 2 == 1 ? ".5" : "");
    }

    static int parseAngle(String s) {
        int dot = s.indexOf('.');
        if (dot < 0) return 2 * Integer.parseInt(s);
        return 2 * Integer.parseInt(s.substring(0, dot)) + 1;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int[] count = new int[361];
        for (int h = 0; h < 24; h++)
            for (int m = 0; m < 60; m++) count[halfAngle(h, m)]++;
        int q = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            String kind = st.nextToken(), s = st.nextToken();
            if (kind.equals("T")) {
                int hh = Integer.parseInt(s.substring(0, 2)), mm = Integer.parseInt(s.substring(3, 5));
                out.append(show(halfAngle(hh, mm))).append('\n');              // viz: time
            } else {
                out.append(count[parseAngle(s)]).append('\n');                 // viz: count
            }
        }
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }
}
