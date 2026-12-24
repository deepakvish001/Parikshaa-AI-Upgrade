import java.io.*;
import java.util.*;

public class Main {
    // Return the bill number for each mark, or -1.
    static int[] giftBills(long[] bill, long[] mark) {
        long[] total = new long[bill.length + 1];
        for (int i = 0; i < bill.length; i++) total[i + 1] = total[i] + bill[i];
        int[] answer = new int[mark.length];
        for (int k = 0; k < mark.length; k++) {
            long t = mark[k];
            int low = 1, high = total.length;
            while (low < high) {
                int mid = (low + high) / 2;
                if (total[mid] >= t) high = mid;  // viz: look
                else low = mid + 1;
            }
            answer[k] = low < total.length ? low : -1;
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long[] bill = new long[n], mark = new long[q];
        for (int i = 0; i < n; i++) bill[i] = in.nextLong();
        for (int i = 0; i < q; i++) mark[i] = in.nextLong();
        StringBuilder out = new StringBuilder();
        for (int v : giftBills(bill, mark)) out.append(v).append(' ');
        System.out.println(out.toString().trim());
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
