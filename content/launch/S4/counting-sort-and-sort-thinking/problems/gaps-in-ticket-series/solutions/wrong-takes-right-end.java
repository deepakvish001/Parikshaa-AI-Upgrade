import java.io.*;
import java.util.*;

// Mistake: after sorting, the gap loop runs x = a + 1 .. b with <=, so it also prints b,
// a number that a stub does have.
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        int[] t = new int[n];
        for (int i = 0; i < n; i++) t[i] = Integer.parseInt(st.nextToken());
        Arrays.sort(t);
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < n; i++) {
            int a = t[i - 1], b = t[i];
            if (b - a > 1) {
                for (int x = a + 1; x <= b; x++) {
                    if (out.length() > 0) out.append(' ');
                    out.append(x);
                }
            }
        }
        System.out.println(out.length() > 0 ? out.toString() : "NONE");
    }
}
