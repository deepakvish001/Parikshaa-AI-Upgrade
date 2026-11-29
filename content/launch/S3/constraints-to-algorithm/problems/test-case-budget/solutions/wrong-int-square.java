import java.io.*;

public class Main {
    // Bug: total is long, but n is int, so n * n is done in 32 bits and wraps before it is added.
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int t = (int) in.nval;
        long total = 0;
        for (int i = 0; i < t; i++) {
            in.nextToken();
            int n = (int) in.nval;
            total += n * n;
        }
        System.out.print(total + "\n" + (total <= 100000000L ? "YES" : "NO") + "\n");
    }
}
