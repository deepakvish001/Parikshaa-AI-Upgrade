import java.io.*;

public class Main {
    // Bug: count is an int. Doubling past 2^30 wraps to negative numbers, then to 0.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < t; i++) {
            int k = Integer.parseInt(br.readLine().trim());
            int count = 1;
            for (int day = 0; day < k; day++) count = count * 2;
            out.append(count).append('\n');
        }
        System.out.print(out);
    }
}
