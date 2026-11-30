import java.io.*;
import java.util.*;

public class Main {
    // n is up to 10^18, so it needs long. At most 59 halvings per number.
    static int halvings(long n) {
        int steps = 0;                // viz: start
        while (n > 1) {
            n = n / 2;                // viz: halve
            steps++;
        }
        return steps;                 // same as 63 - Long.numberOfLeadingZeros(n) for the original n
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer("");
        StringBuilder out = new StringBuilder();
        while (!st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        int t = Integer.parseInt(st.nextToken());
        for (int i = 0; i < t; i++) {
            while (!st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
            long n = Long.parseLong(st.nextToken());
            out.append(halvings(n)).append('\n');   // viz: answer
        }
        System.out.print(out);
    }
}
