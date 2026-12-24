import java.io.*;
import java.util.*;

public class Main {
    static int bestPay(int n, int[] days, int[] due, int[] pay) {
        Integer[] order = new Integer[n];
        int top = 0;
        for (int i = 0; i < n; i++) {
            order[i] = i;
            top = Math.max(top, due[i]);
        }
        Arrays.sort(order, (a, b) -> due[a] - due[b]);
        int[] best = new int[top + 1];
        int answer = 0;
        for (int i : order) {
            for (int t = due[i]; t >= days[i]; t--) {
                if (best[t - days[i]] + pay[i] > best[t]) best[t] = best[t - days[i]] + pay[i];
                answer = Math.max(answer, best[t]);
            }
            int now = answer;  // viz: field
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] days = new int[n], due = new int[n], pay = new int[n];
        for (int i = 0; i < n; i++) {
            days[i] = in.nextInt();
            due[i] = in.nextInt();
            pay[i] = in.nextInt();
        }
        System.out.println(bestPay(n, days, due, pay));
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
