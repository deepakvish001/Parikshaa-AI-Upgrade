import java.io.*;

public class Main {
    // Bug: 1 << (bits + 1) is an int shift. It is right while bits + 1 <= 30 and wrong from n = 2^30 on.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < t; i++) {
            long n = Long.parseLong(br.readLine().trim());
            int bits = 0;
            for (long m = n; m > 0; m /= 2) bits++;
            long calls = (1 << (bits + 1)) - 1;
            out.append(calls).append(' ').append(bits + 1).append('\n');
        }
        System.out.print(out);
    }
}
