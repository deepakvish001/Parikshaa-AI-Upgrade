import java.io.*;
import java.util.*;

public class Main {
    // friendship i joins a[i] and b[i]; who[j] first heard at minute[j]. Return the starters in order.
    static List<Integer> possibleStarters(int n, int k, int[] a, int[] b, int[] who, int[] minute) {
        int[] first = new int[n + 1], next = new int[2 * a.length + 1], to = new int[2 * a.length + 1];
        int used = 0;
        for (int i = 0; i < a.length; i++) {
            to[++used] = b[i];
            next[used] = first[a[i]];
            first[a[i]] = used;
            to[++used] = a[i];
            next[used] = first[b[i]];
            first[b[i]] = used;
        }
        int[] fits = new int[n + 1];
        int[] heard = new int[n + 1];
        int[] line = new int[n];
        for (int j = 0; j < k; j++) {
            Arrays.fill(heard, -1);
            heard[who[j]] = 0;
            line[0] = who[j];
            int tail = 1;
            for (int head = 0; head < tail; head++) {
                int x = line[head];
                for (int e = first[x]; e != 0; e = next[e]) {
                    int y = to[e];
                    if (heard[y] < 0) {
                        heard[y] = heard[x] + 1;
                        line[tail++] = y;
                    }
                }
            }
            for (int h = 0; h < tail; h++) {
                if (heard[line[h]] == minute[j]) {
                    fits[line[h]]++;  // viz: fit
                }
            }
        }
        List<Integer> starters = new ArrayList<>();
        for (int x = 1; x <= n; x++)
            if (fits[x] == k) starters.add(x);
        return starters;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int k = in.nextInt();
        int[] a = new int[m], b = new int[m], who = new int[k], minute = new int[k];
        for (int i = 0; i < m; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        for (int j = 0; j < k; j++) {
            who[j] = in.nextInt();
            minute[j] = in.nextInt();
        }
        List<Integer> starters = possibleStarters(n, k, a, b, who, minute);
        System.out.println(starters.size());
        StringBuilder out = new StringBuilder();
        for (int x : starters) out.append(out.length() == 0 ? "" : " ").append(x);
        if (out.length() > 0) System.out.println(out);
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
