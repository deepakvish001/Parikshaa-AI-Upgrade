import java.io.*;
import java.util.*;

// Tempting: String.trim() removes spaces at both ends. So "  5" and "5" look equal, although
// only spaces at the END may be ignored; a line indented by mistake is called a match.
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int tests = Integer.parseInt(br.readLine().trim());
        for (int t = 1; t <= tests; t++) {
            int a = Integer.parseInt(br.readLine().trim());
            String[] brute = new String[a];
            for (int i = 0; i < a; i++) brute[i] = br.readLine().trim();
            int b = Integer.parseInt(br.readLine().trim());
            String[] fast = new String[b];
            for (int i = 0; i < b; i++) fast[i] = br.readLine().trim();
            for (int j = 0; j < Math.max(a, b); j++) {
                String x = j < a ? brute[j] : null, y = j < b ? fast[j] : null;
                if (!Objects.equals(x, y)) {
                    System.out.println("DIFF test " + t + " line " + (j + 1));
                    System.out.println("brute: " + (x == null ? "missing" : "[" + x + "]"));
                    System.out.println("fast: " + (y == null ? "missing" : "[" + y + "]"));
                    return;
                }
            }
        }
        System.out.println("ALL MATCH");
    }
}
