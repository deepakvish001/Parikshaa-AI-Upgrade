import java.io.*;
import java.util.*;

public class Main {
    static class Node {
        int bib, time;
        Node next;

        Node(int bib, int time) {
            this.bib = bib;
            this.time = time;
        }
    }

    // Wrong: the walk never checks that cur.next exists. When the new runner is the
    // slowest so far (or the board is empty), cur reaches the last node, cur.next is null,
    // and cur.next.time throws NullPointerException.
    static void insertSorted(Node dummy, Node x) {
        Node cur = dummy;
        while (cur.next.time <= x.time) cur = cur.next;
        x.next = cur.next;
        cur.next = x;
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
            st.nextToken();
            int q = (int) st.nval;
            Node dummy = new Node(0, 0);
            Node last = dummy;
            for (int i = 0; i < n; i++) {
                st.nextToken();
                int b = (int) st.nval;
                st.nextToken();
                Node x = new Node(b, (int) st.nval);
                last.next = x;
                last = x;
            }
            for (int i = 0; i < q; i++) {
                st.nextToken();
                int b = (int) st.nval;
                st.nextToken();
                insertSorted(dummy, new Node(b, (int) st.nval));
            }
            StringBuilder line = new StringBuilder();
            for (Node cur = dummy.next; cur != null; cur = cur.next) {
                if (line.length() > 0) line.append(' ');
                line.append(cur.bib);
            }
            out.append(line).append('\n');
        }
        System.out.print(out);
    }
}
