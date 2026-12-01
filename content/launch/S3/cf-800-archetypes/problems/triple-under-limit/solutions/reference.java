import java.io.*;

public class Main {
    // Every triple a <= b <= c <= n (about 1.35 * 10^6 for n = 200). With c the longest side,
    // a^2 + b^2 >= c^2 means no angle above 90 degrees and already implies a + b > c.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        long count = 0;
        for (int c = 1; c <= n; c++)
            for (int b = 1; b <= c; b++)
                for (int a = 1; a <= b; a++)
                    if (a * a + b * b >= c * c) {
                        count++;                                               // viz: good
                    }
        System.out.println(count);                                             // viz: answer
    }
}
