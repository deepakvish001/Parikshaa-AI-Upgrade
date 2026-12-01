import java.io.*;

public class Main {
    // Bug: reads n as an int. Integer.parseInt throws on any n above 2147483647.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < t; i++) {
            int n = Integer.parseInt(br.readLine().trim());
            int steps = 0;
            while (n > 1) {
                steps++;
                if (n % 2 == 0) n /= 2;
                else n -= 1;
            }
            out.append(steps).append('\n');
        }
        System.out.print(out);
    }
}
