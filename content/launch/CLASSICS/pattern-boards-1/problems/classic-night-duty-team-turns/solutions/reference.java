import java.io.*;
import java.util.*;

public class Main {
    static class DutyList {
        private final String names;
        private final int k;
        private final int[] idx;
        private boolean done = false;

        DutyList(String names, int k) {
            this.names = names;
            this.k = k;
            idx = new int[k];
            for (int i = 0; i < k; i++) idx[i] = i;
        }

        boolean hasNext() {
            return !done;
        }

        String next() {
            if (done) return "-";
            int n = names.length();
            StringBuilder team = new StringBuilder();
            for (int i : idx) team.append(names.charAt(i));  // viz: team
            int i = k - 1;
            while (i >= 0 && idx[i] == n - k + i) i--;
            if (i < 0) {
                done = true;
            } else {
                idx[i]++;  // viz: move
                for (int j = i + 1; j < k; j++) idx[j] = idx[j - 1] + 1;
            }
            return team.toString();
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String names = in.next();
        int k = in.nextInt();
        String calls = in.next();
        DutyList duty = new DutyList(names, k);
        StringBuilder out = new StringBuilder();
        for (char call : calls.toCharArray()) {
            if (call == 'H') out.append(duty.hasNext() ? "yes" : "no").append('\n');
            else out.append(duty.next()).append('\n');
        }
        System.out.print(out);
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
