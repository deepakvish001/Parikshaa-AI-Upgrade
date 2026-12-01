import java.io.*;
import java.util.*;

public class Main {
    // Boxes 1, 2, ..., n are pushed onto a stack in this order. You may pop at any time.
    // Can the pops come out in the order given in out[]?
    static boolean canPop(int[] out) {
        ArrayDeque<Integer> st = new ArrayDeque<>();   // ArrayDeque, not the old Stack class
        int next = 1;                                  // the next box still to push
        for (int want : out) {
            while (next <= want) st.push(next++);
            if (st.isEmpty() || st.peek() != want) return false;   // peek() is an Integer: unbox with !=
            st.pop();
        }
        return true;
    }

    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int t = (int) in.nval;
        StringBuilder sb = new StringBuilder();
        for (int c = 0; c < t; c++) {
            in.nextToken();
            int n = (int) in.nval;
            int[] out = new int[n];
            for (int i = 0; i < n; i++) { in.nextToken(); out[i] = (int) in.nval; }
            sb.append(canPop(out) ? "YES" : "NO").append("\n");
        }
        System.out.print(sb);
    }
}
