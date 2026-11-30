import java.io.*;

public class Main {
    // Bug: reads n with Integer.parseInt. Any n above 2^31 - 1 throws NumberFormatException.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int q = 0; q < t; q++) {
            int n = Integer.parseInt(br.readLine().trim());
            out.append(n / 3 + n / 5 - n / 15).append('\n');
        }
        System.out.print(out);
    }
}
