import java.io.*;
import java.util.*;

public class Main {
    // Wrong: knows the century rule but forgets the 400 rule, so 2000 is called not leap.
    static boolean isLeap(int y) {
        return y % 4 == 0 && y % 100 != 0;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            int y = Integer.parseInt(br.readLine().trim());
            out.append(isLeap(y) ? "YES" : "NO").append('\n');
        }
        System.out.print(out);
    }
}
