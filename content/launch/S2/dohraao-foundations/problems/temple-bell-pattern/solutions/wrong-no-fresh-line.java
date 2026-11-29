import java.io.*;
import java.util.*;

public class Main {
    // Wrong: one StringBuilder is shared by every test and never cleared,
    // so each line also repeats all the bells of the earlier tests.
    static StringBuilder line = new StringBuilder();

    static void ring(int k) {
        if (k == 1) {
            line.append(1);
            return;
        }
        line.append(k).append(' ');
        ring(k - 1);
        line.append(' ').append(k);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int q = 0; q < t; q++) {
            int n = Integer.parseInt(br.readLine().trim());
            if (line.length() > 0) line.append(' ');
            ring(n);
            out.append(line).append('\n');
        }
        System.out.print(out);
    }
}
