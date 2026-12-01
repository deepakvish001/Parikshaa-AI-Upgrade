import java.io.*;
import java.util.*;

public class Main {
    // Wrong: the second loop walks i up again (1, 2, 3, ...), so the partners n / i
    // come out biggest first: for n = 12 it prints 1 2 3 12 6 4.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            long n = Long.parseLong(br.readLine().trim());
            StringBuilder line = new StringBuilder();
            for (long i = 1; i * i <= n; i++) {
                if (n % i == 0) line.append(i > 1 ? " " : "").append(i);
            }
            for (long i = 1; i * i <= n; i++) {
                if (n % i == 0 && i * i != n) line.append(' ').append(n / i);
            }
            out.append(line).append('\n');
        }
        System.out.print(out);
    }
}
