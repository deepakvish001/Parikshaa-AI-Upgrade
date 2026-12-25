import java.io.*;
import java.util.*;

public class Main {
    // One number for each group: 1 for A, 2 for B, 4 for +.
    static ArrayList<Integer> codes(String text) {
        ArrayList<Integer> out = new ArrayList<>();
        int value = 0;
        for (int i = 0; i < text.length(); i++) {
            char ch = text.charAt(i);
            if (ch == 'A') value |= 1;
            else if (ch == 'B') value |= 2;
            else if (ch == '+' || ch == '-') {
                out.add(value | (ch == '+' ? 4 : 0));
                value = 0;
            }
        }
        return out;
    }

    // Return {patients served, position of the first bag left or 0}.
    static int[] serveLine(String bags, String patients) {
        ArrayList<Integer> have = codes(bags);
        int[][] stock = new int[8][have.size()];
        int[] size = new int[8];
        int[] head = new int[8];
        for (int i = 0; i < have.size(); i++) {
            int group = have.get(i);
            stock[group][size[group]++] = i + 1;  // viz: add
        }
        int served = 0;
        for (int need : codes(patients)) {
            int best = 1000000000, pick = -1;
            for (int g = 0; g < 8; g++)
                if ((g & ~need) == 0 && head[g] < size[g] && stock[g][head[g]] < best) {
                    best = stock[g][head[g]];
                    pick = g;
                }
            if (pick >= 0) {
                head[pick]++;
                served++;  // viz: give
            }
        }
        int first = 0;
        for (int g = 0; g < 8; g++)
            if (head[g] < size[g] && (first == 0 || stock[g][head[g]] < first)) first = stock[g][head[g]];
        return new int[] {served, first};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String bags = in.next();
        String patients = in.next();
        int[] answer = serveLine(bags, patients);
        System.out.println(answer[0] + " " + answer[1]);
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
