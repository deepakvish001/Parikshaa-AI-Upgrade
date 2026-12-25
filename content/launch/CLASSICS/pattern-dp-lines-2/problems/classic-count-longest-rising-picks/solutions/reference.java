import java.io.*;
import java.util.*;

public class Main {
    static int countCharts(int n, int[] marks) {
        final int mod = 1000000007;
        int[] length = new int[n];
        int[] ways = new int[n];
        int longest = 0;
        for (int i = 0; i < n; i++) {
            length[i] = 1;
            ways[i] = 1;
            for (int j = 0; j < i; j++) {
                if (marks[j] >= marks[i]) continue;
                int reach = length[j] + 1;
                if (reach > length[i]) {
                    length[i] = reach;
                    ways[i] = ways[j];
                } else if (reach == length[i]) {
                    ways[i] = (ways[i] + ways[j]) % mod;
                }
            }
            longest = Math.max(longest, length[i]);  // viz: end
        }
        int answer = 0;
        for (int i = 0; i < n; i++)
            if (length[i] == longest) answer = (answer + ways[i]) % mod;
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] marks = new int[n];
        for (int i = 0; i < n; i++) marks[i] = in.nextInt();
        System.out.println(countCharts(n, marks));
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
