import java.io.*;

public class Main {
    // 2^k for k up to 62 fits in long (2^62 < 2^63 - 1).
    static long peopleOnDay(int k) {
        long count = 1;               // viz: start
        for (int day = 0; day < k; day++) {
            count = count * 2;        // viz: double
        }
        return count;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StreamTokenizer in = new StreamTokenizer(br);
        in.nextToken();
        int t = (int) in.nval;
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < t; i++) {
            in.nextToken();
            int k = (int) in.nval;
            out.append(peopleOnDay(k)).append('\n');   // viz: answer
        }
        System.out.print(out);
    }
}
