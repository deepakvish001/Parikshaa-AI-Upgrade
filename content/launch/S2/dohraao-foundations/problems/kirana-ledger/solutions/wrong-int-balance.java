import java.io.*;
import java.util.*;

public class Main {
    // Wrong: keeps the balance in an int, so three entries of + 1000000000 wrap past 2^31 - 1 and the balance becomes negative.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        int balance = 0;
        int bestSpend = 0;
        String bestItem = "NONE";
        for (int k = 0; k < n; k++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            String sign = st.nextToken();
            int amount = Integer.parseInt(st.nextToken());
            String item = st.nextToken();
            if (sign.equals("+")) balance += amount;
            else balance -= amount;
            if (sign.equals("-") && amount > bestSpend) {
                bestSpend = amount;
                bestItem = item;
            }
        }
        System.out.print(balance + "\n" + bestItem + "\n");
    }
}
