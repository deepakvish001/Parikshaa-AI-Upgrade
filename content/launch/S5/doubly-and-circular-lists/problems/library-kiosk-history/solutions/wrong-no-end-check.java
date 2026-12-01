import java.io.*;
import java.util.*;

public class Main {
    static class Node {
        String page;
        Node prev, next;
        Node(String p) { page = p; }
    }

    static Node cur;

    // Wrong: back and forward take k steps without checking for the end of the history.
    // When fewer than k pages exist on that side, cur becomes null and the next
    // cur.prev / cur.next throws NullPointerException.
    static String goBack(long k) {
        for (long s = 0; s < k; s++) cur = cur.prev;
        return cur.page;
    }

    static String goForward(long k) {
        for (long s = 0; s < k; s++) cur = cur.next;
        return cur.page;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(br.readLine().trim());
        cur = new Node("home");
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            String cmd = st.nextToken(), arg = st.nextToken();
            if (cmd.equals("visit")) {
                Node node = new Node(arg);
                node.prev = cur;
                cur.next = node;
                cur = node;
                out.append(cur.page);
            } else if (cmd.equals("back")) {
                out.append(goBack(Long.parseLong(arg)));
            } else {
                out.append(goForward(Long.parseLong(arg)));
            }
            out.append('\n');
        }
        System.out.print(out);
    }
}
