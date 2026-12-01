import java.io.*;

public class Main {
    // Bug: n * n / 2 counts each person shaking their own hand and keeps half of that.
    // For n = 4 it prints 8 instead of 6.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < t; i++) {
            long n = Long.parseLong(br.readLine().trim());
            out.append(n * n / 2).append('\n');
        }
        System.out.print(out);
    }
}
