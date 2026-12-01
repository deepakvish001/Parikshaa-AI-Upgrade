import java.io.*;

public class Main {
    // n is up to 2*10^9, so n * (n - 1) is up to 4*10^18: it needs long.
    static long handshakes(long n) {
        long product = n * (n - 1);   // viz: product
        long ans = product / 2;       // viz: half
        return ans;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < t; i++) {
            long n = Long.parseLong(br.readLine().trim());   // viz: read
            out.append(handshakes(n)).append('\n');          // viz: answer
        }
        System.out.print(out);
    }
}
