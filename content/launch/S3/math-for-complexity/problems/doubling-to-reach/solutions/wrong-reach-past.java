import java.io.*;

public class Main {
    // Bug: keeps doubling while a <= b, so it stops only when a is strictly above b.
    // When b is exactly a * 2^k (a == b too) it prints one year too many.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < t; i++) {
            String[] parts = br.readLine().trim().split(" ");
            long a = Long.parseLong(parts[0]);
            long b = Long.parseLong(parts[1]);
            int k = 0;
            while (a <= b) {
                a = a * 2;
                k++;
            }
            out.append(k).append('\n');
        }
        System.out.print(out);
    }
}
