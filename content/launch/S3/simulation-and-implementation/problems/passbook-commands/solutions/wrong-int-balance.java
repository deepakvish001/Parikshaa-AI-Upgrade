import java.io.*;
import java.util.*;

public class Main {
    static String rupees(int p) {
        int paise = Math.abs(p % 100);
        return (p / 100) + "." + (paise < 10 ? "0" : "") + paise;
    }

    // Bug: the balance and the totals are int paise. Each amount fits in an int,
    // but 3 deposits of 10^9 paise already make 3 * 10^9 > 2147483647, and the
    // balance wraps to a negative number.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int q = Integer.parseInt(br.readLine().trim());
        int bal = 0, fees = 0, earned = 0;
        int done = 0;
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            String cmd = st.nextToken();
            if (cmd.equals("DEPOSIT")) {
                bal += Integer.parseInt(st.nextToken());
                out.append(rupees(bal)).append('\n');
            } else if (cmd.equals("WITHDRAW")) {
                int x = Integer.parseInt(st.nextToken());
                int fee = done < 3 ? 0 : 1500;
                if (bal >= x + fee) {
                    bal -= x + fee;
                    done++;
                    fees += fee;
                    out.append(rupees(bal)).append('\n');
                } else {
                    out.append("REJECTED\n");
                }
            } else if (cmd.equals("INTEREST")) {
                int r = Integer.parseInt(st.nextToken());
                int add = (int) ((long) bal * r / 10000);
                bal += add;
                earned += add;
                out.append(rupees(add)).append('\n');
            } else {
                out.append(rupees(bal)).append(' ').append(rupees(earned)).append(' ').append(rupees(fees)).append('\n');
            }
        }
        System.out.print(out);
    }
}
