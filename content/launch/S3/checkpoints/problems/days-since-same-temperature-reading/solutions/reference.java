import java.io.*;
import java.util.*;

public class Main {
    static int[] daysSince(int n, int[] temp) {
        HashMap<Integer, Integer> last = new HashMap<>();
        int[] answer = new int[n];
        for (int i = 0; i < n; i++) {
            answer[i] = last.containsKey(temp[i]) ? i - last.get(temp[i]) : -1;  // viz: look
            last.put(temp[i], i);
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] temp = new int[n];
        for (int i = 0; i < n; i++) temp[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int gap : daysSince(n, temp)) out.append(gap).append(' ');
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
