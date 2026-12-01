import java.io.*;
import java.util.*;

public class Main {
    static final int FREE = 3;
    static final long FEE = 1500;

    // 1234505 paise -> "12345.05"
    static String rupees(long p) {
        long paise = p % 100;
        return (p / 100) + "." + (paise < 10 ? "0" : "") + paise;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int q = Integer.parseInt(br.readLine().trim());
        long bal = 0, fees = 0, earned = 0;   // whole paise, 64-bit
        int done = 0;
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            String cmd = st.nextToken();
            if (cmd.equals("DEPOSIT")) {
                long x = Long.parseLong(st.nextToken());
                bal += x;
                out.append(rupees(bal)).append('\n');                          // viz: deposit
            } else if (cmd.equals("WITHDRAW")) {
                long x = Long.parseLong(st.nextToken());
                long fee = done < FREE ? 0 : FEE;
                if (bal >= x + fee) {
                    bal -= x + fee;
                    done++;
                    fees += fee;
                    out.append(rupees(bal)).append('\n');                      // viz: withdraw
                } else {
                    out.append("REJECTED\n");                                  // viz: rejected
                }
            } else if (cmd.equals("INTEREST")) {
                long r = Long.parseLong(st.nextToken());
                long add = bal * r / 10000;
                bal += add;
                earned += add;
                out.append(rupees(add)).append('\n');                          // viz: interest
            } else {
                out.append(rupees(bal)).append(' ').append(rupees(earned)).append(' ').append(rupees(fees)).append('\n');  // viz: print
            }
        }
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }
}
