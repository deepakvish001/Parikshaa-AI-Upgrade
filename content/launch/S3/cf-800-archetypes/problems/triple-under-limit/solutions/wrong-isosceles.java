import java.io.*;

public class Main {
    // Bug: a closed form guessed from n = 1, 2, 3 (answers 1, 3, 6): n * (n + 1) / 2, which
    // counts only the triples with b = c. Those always work, but they are not all: for
    // n = 4 (sample 1) it misses 3, 3, 4 (9 + 9 >= 16) and prints 10 instead of 11.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        long n = Long.parseLong(br.readLine().trim());
        System.out.println(n * (n + 1) / 2);
    }
}
