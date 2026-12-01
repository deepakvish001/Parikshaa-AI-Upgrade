import java.io.*;
import java.util.*;

public class Main {
    // Returns -1 if every bracket ( ) [ ] { } in s is matched. Otherwise returns the index
    // (from 0) of the first closer that has no opener or the wrong opener; if there is no
    // such closer but openers are left at the end, the index of the last opener still open.
    static int firstError(String s) {
        Deque<Integer> st = new ArrayDeque<>();
        // TODO: walk s; push the INDEX of each opener; for a closer, check that the stack
        // is not empty and the opener on top is the same kind, else return i; pop it.
        // At the end, return -1 if the stack is empty, else the index on top.
        return -1;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            int e = firstError(br.readLine().trim());
            out.append(e < 0 ? "YES" : "NO " + e).append('\n');
        }
        System.out.print(out);
    }
}
