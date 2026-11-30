import java.io.*;

public class Main {
    // Bug: the table is int, so fact[i - 1] * i is an int product. fact[i - 1] can be close to
    // 10^9 and i up to 10^6, so the product wraps around before the % is taken.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        int[] ns = new int[t];
        int top = 0;
        for (int k = 0; k < t; k++) {
            ns[k] = Integer.parseInt(br.readLine().trim());
            top = Math.max(top, ns[k]);
        }
        int[] fact = new int[top + 1];
        fact[0] = 1;
        for (int i = 1; i <= top; i++) fact[i] = fact[i - 1] * i % 1000000007;
        StringBuilder out = new StringBuilder();
        for (int n : ns) out.append(fact[n]).append('\n');
        System.out.print(out);
    }
}
