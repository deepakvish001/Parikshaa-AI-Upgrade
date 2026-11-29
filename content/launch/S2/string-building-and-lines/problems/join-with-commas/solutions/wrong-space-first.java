import java.io.*;
import java.util.*;

public class Main {
    // Wrong: puts the space BEFORE the comma, so the line reads "12 ,-5 ,0" instead of "12, -5, 0".
    static String joinWithCommas(int[] values) {
        StringBuilder r = new StringBuilder();
        for (int i = 0; i < values.length; i++) {
            if (i > 0) r.append(" ,");
            r.append(values[i]);
        }
        return r.toString();
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        int[] values = new int[n];
        for (int i = 0; i < n; i++) values[i] = Integer.parseInt(st.nextToken());
        System.out.println(joinWithCommas(values));
    }
}
