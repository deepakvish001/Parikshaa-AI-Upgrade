import java.io.*;
import java.util.*;

public class Main {
    // Wrong: keeps the total and marks * n in int, which overflows once they pass about 2.1 * 10^9.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        String[] names = new String[n];
        int[] marks = new int[n];
        int total = 0;
        for (int i = 0; i < n; i++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            names[i] = st.nextToken();
            marks[i] = Integer.parseInt(st.nextToken());
            total += marks[i];
        }
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (marks[i] * n > total) {
                if (out.length() > 0) out.append(' ');
                out.append(names[i]);
            }
        }
        System.out.println(out.length() > 0 ? out.toString() : "NONE");
    }
}
