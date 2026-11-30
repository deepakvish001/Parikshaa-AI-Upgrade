import java.io.*;

public class Main {
    // Bug: the total and the day's coins are ints. Right up to k = 30 (2^31 - 1 just fits), wrong from k = 31.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < t; i++) {
            int k = Integer.parseInt(br.readLine().trim());
            int total = 0, coins = 1;
            for (int day = 0; day <= k; day++) {
                total += coins;
                coins *= 2;
            }
            out.append(total).append('\n');
        }
        System.out.print(out);
    }
}
