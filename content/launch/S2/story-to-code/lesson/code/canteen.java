import java.io.*;
import java.util.*;

public class Main {
    // Story: a plate costs 40 rupees, a thali 70. Each order is a type ('P' or 'T') and a quantity.
    // Input: n, then n lines "type qty". Output: the total bill.
    static long priceOf(char type) {
        if (type == 'P') return 40;
        return 70;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        long total = 0;
        for (int i = 0; i < n; i++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            char type = st.nextToken().charAt(0);
            long qty = Long.parseLong(st.nextToken());
            total += priceOf(type) * qty;
        }
        System.out.println(total);
    }
}
