import java.io.*;
import java.util.*;

public class Main {
    static class Node {
        int val;
        Node next;

        Node(int val) { this.val = val; }
    }

    static Node head, tail;

    // Wrong: the first append sets head but forgets tail, and later appends move tail
    // only inside the else branch. tail is still null at the second append, so
    // tail.next throws NullPointerException.
    static void pushBack(int v) {
        Node x = new Node(v);
        if (head == null) {
            head = x;
        } else {
            tail.next = x;
            tail = x;
        }
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StreamTokenizer st = new StreamTokenizer(br);
        st.nextToken();
        int t = (int) st.nval;
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            st.nextToken();
            int n = (int) st.nval;
            head = null;
            tail = null;
            for (int i = 0; i < n; i++) {
                st.nextToken();
                pushBack((int) st.nval);
            }
            int length = 0;
            StringBuilder line = new StringBuilder();
            for (Node cur = head; cur != null; cur = cur.next) {
                if (length > 0) line.append(' ');
                line.append(cur.val);
                length++;
            }
            out.append(length).append('\n').append(line).append('\n');
        }
        System.out.print(out);
    }
}
