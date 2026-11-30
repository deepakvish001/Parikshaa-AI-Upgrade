import java.io.*;

public class Main {
    // Bug: adds every balance into an int and takes the mod only at the end.
    // The true sum reaches about 4.5 * 10^12, so the int wraps long before that.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        String s = br.readLine().trim();
        int balance = 0, total = 0;
        for (int i = 0; i < n; i++) {
            balance += s.charAt(i) - '0';
            total += balance;
        }
        System.out.print(balance + "\n" + (total % 1000000007) + "\n");
    }
}
