import java.io.*;

public class Main {
    // Inclusion-exclusion: multiples of 3, plus multiples of 5, minus the multiples of 15 counted twice.
    // n is up to 10^18, so it must be long; the answer is smaller than n, so it fits too.
    static long countMarked(long n) {
        long threes = n / 3;          // viz: threes
        long fives = n / 5;           // viz: fives
        long both = n / 15;           // viz: both
        return threes + fives - both;
    }

    public static void main(String[] args) throws IOException {
        // Each n is read as text and parsed with Long.parseLong, which is exact.
        // StreamTokenizer would store it as a double and round values near 10^18.
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int q = 0; q < t; q++) {
            long n = Long.parseLong(br.readLine().trim());
            out.append(countMarked(n)).append('\n');   // viz: answer
        }
        System.out.print(out);
    }
}
