import java.io.*;
import java.util.*;

public class Main {
    static class Node {
        int val;
        Node next;
        Node(int v) { val = v; }
    }

    // Wrong: stops printing when the chain runs out, so with more buses than yatris
    // the empty buses (the lines "0") are missing.
    public static void main(String[] args) throws IOException {
        StreamTokenizer st = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        st.nextToken();
        int n = (int) st.nval;
        st.nextToken();
        int k = (int) st.nval;
        Node head = null, tail = null;
        for (int i = 0; i < n; i++) {
            st.nextToken();
            Node node = new Node((int) st.nval);
            if (head == null) head = node;
            else tail.next = node;
            tail = node;
        }
        int base = n / k, extra = n % k;
        StringBuilder out = new StringBuilder();
        Node cur = head;
        for (int b = 0; b < k && cur != null; b++) {
            int size = base + (b < extra ? 1 : 0);
            out.append(size);
            for (int s = 0; s < size; s++) {
                out.append(' ').append(cur.val);
                cur = cur.next;
            }
            out.append('\n');
        }
        System.out.print(out);
    }
}
