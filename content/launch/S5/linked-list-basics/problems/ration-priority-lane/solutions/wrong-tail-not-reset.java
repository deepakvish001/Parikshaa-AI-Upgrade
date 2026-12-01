import java.io.*;
import java.util.*;

public class Main {
    static class Node {
        int card;
        Node next;

        Node(int card, Node next) {
            this.card = card;
            this.next = next;
        }
    }

    static Node head, tail;

    static void join(int v) {
        Node x = new Node(v, null);
        if (head == null) {
            head = x;
        } else {
            tail.next = x;
        }
        tail = x;
    }

    static void vip(int v) {
        head = new Node(v, head);
        if (tail == null) tail = head;
    }

    // Wrong: when the last person is served, head becomes null but tail still points
    // at that person's old node. A later vip sees tail != null and leaves it there, and
    // the next join links its node after that dead node, where nobody can reach it.
    static int serve() {
        if (head == null) return 0;
        int card = head.card;
        head = head.next;
        return card;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer("");
        StringBuilder out = new StringBuilder();
        st = new StringTokenizer(br.readLine());
        int t = Integer.parseInt(st.nextToken());
        while (t-- > 0) {
            int q = Integer.parseInt(br.readLine().trim());
            head = null;
            tail = null;
            for (int i = 0; i < q; i++) {
                st = new StringTokenizer(br.readLine());
                String op = st.nextToken();
                if (op.equals("join")) join(Integer.parseInt(st.nextToken()));
                else if (op.equals("vip")) vip(Integer.parseInt(st.nextToken()));
                else {
                    int got = serve();
                    out.append(got != 0 ? String.valueOf(got) : "empty").append('\n');
                }
            }
            StringBuilder line = new StringBuilder();
            for (Node cur = head; cur != null; cur = cur.next) {
                if (line.length() > 0) line.append(' ');
                line.append(cur.card);
            }
            out.append(line.length() > 0 ? line.toString() : "empty").append('\n');
        }
        System.out.print(out);
    }
}
