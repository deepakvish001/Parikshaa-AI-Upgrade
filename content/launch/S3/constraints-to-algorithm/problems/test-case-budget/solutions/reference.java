import java.io.*;

public class Main {
    // The total reaches 10^4 * 10^10 = 10^14, so it is long, and so is every n * n.
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        final long LIMIT = 100000000L;
        in.nextToken();
        int t = (int) in.nval;
        long total = 0;                                    // viz: start
        for (int i = 0; i < t; i++) {
            in.nextToken();
            long n = (long) in.nval;
            total = total + n * n;                         // viz: add
        }
        String verdict = total <= LIMIT ? "YES" : "NO";    // viz: verdict
        System.out.print(total + "\n" + verdict + "\n");
    }
}
