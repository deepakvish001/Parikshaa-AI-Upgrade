import java.io.*;
import java.util.*;

public class Main {
    static int root(int[] parent, int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }

    // requests[i] is {a, b}. Fill answers and return the number of clubs.
    static int hallRequests(int n, int k, int[][] requests, String[] answers) {
        int[] parent = new int[n + 1];
        int[] size = new int[n + 1];
        for (int i = 0; i <= n; i++) {
            parent[i] = i;
            size[i] = 1;
        }
        int clubs = n;
        for (int i = 0; i < requests.length; i++) {
            int ra = root(parent, requests[i][0]), rb = root(parent, requests[i][1]);
            if (ra == rb) {
                answers[i] = "same";
            } else if (size[ra] + size[rb] > k) {
                answers[i] = "full";
            } else {
                if (size[ra] < size[rb]) {
                    int hold = ra;
                    ra = rb;
                    rb = hold;
                }
                parent[rb] = ra;
                size[ra] += size[rb];
                clubs--;
                answers[i] = "joined";
            }
            ra = root(parent, requests[i][0]);  // viz: request
        }
        return clubs;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt(), m = in.nextInt();
        int[][] requests = new int[m][2];
        for (int[] r : requests) {
            r[0] = in.nextInt();
            r[1] = in.nextInt();
        }
        String[] answers = new String[m];
        int clubs = hallRequests(n, k, requests, answers);
        StringBuilder out = new StringBuilder();
        for (String s : answers) out.append(s).append('\n');
        System.out.println(out.toString() + clubs);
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
