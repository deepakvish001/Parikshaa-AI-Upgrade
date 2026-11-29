import java.io.*;

public class Main {
    // Each round, n players become ceil(n / 2) = (n + 1) / 2: the winners plus the bye.
    // Integer work only, so there is no rounding near 2^60.
    static int roundsNeeded(long n) {
        int rounds = 0;               // viz: start
        while (n > 1) {
            n = (n + 1) / 2;          // viz: round
            rounds++;
        }
        return rounds;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < t; i++) {
            long n = Long.parseLong(br.readLine().trim());
            // Every match sends exactly 1 player home, so there are n - 1 matches.
            out.append(roundsNeeded(n)).append(' ').append(n - 1).append('\n');   // viz: answer
        }
        System.out.print(out);
    }
}
