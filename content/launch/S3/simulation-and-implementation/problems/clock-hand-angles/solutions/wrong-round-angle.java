import java.io.*;
import java.util.*;

public class Main {
    // Bug: works in double degrees (fine: 0.5 is exact) but then prints
    // Math.round(angle), as if every answer were a whole number. 03:15 gives 8,
    // not 7.5. The count questions are right.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        HashMap<Double, Integer> count = new HashMap<>();
        for (int h = 0; h < 24; h++)
            for (int m = 0; m < 60; m++) count.merge(angle(h, m), 1, Integer::sum);
        int q = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            String kind = st.nextToken(), s = st.nextToken();
            if (kind.equals("T")) {
                out.append(Math.round(angle(Integer.parseInt(s.substring(0, 2)), Integer.parseInt(s.substring(3, 5))))).append('\n');
            } else {
                out.append(count.getOrDefault(Double.parseDouble(s), 0)).append('\n');
            }
        }
        System.out.print(out);
    }

    static double angle(int hh, int mm) {
        double d = Math.abs(30.0 * (hh % 12) + 0.5 * mm - 6.0 * mm);
        return Math.min(d, 360.0 - d);
    }
}
