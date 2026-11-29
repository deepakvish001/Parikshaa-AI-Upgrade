import java.io.*;

public class Main {
    // n is up to 10^18, so it needs long. Pure integer work: no Math.log10, no doubles.
    static int digitCount(long n) {
        int digits = 0;               // viz: start
        while (n > 0) {
            n = n / 10;               // viz: divide
            digits++;
        }
        return digits;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < t; i++) {
            // Long.parseLong, not StreamTokenizer: StreamTokenizer turns numbers into doubles and loses digits.
            long n = Long.parseLong(br.readLine().trim());
            out.append(digitCount(n)).append('\n');   // viz: answer
        }
        System.out.print(out);
    }
}
