import java.io.*;

public class Main {
    // Bug: starts with the wrong sign, -1 + 2 - 3 + ..., so move 1 goes west instead of east.
    // Every answer comes out with the opposite sign: -1 instead of 1 for n = 1.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < t; i++) {
            long n = Long.parseLong(br.readLine().trim());
            long pos = (n % 2 == 0) ? n / 2 : -(n + 1) / 2;
            out.append(pos).append('\n');
        }
        System.out.print(out);
    }
}
