import java.io.*;
import java.util.*;

public class Main {
    static class Node {
        int val;
        Node next;
        Node(int val, Node next) { this.val = val; this.next = next; }
    }

    // Insert v so that it becomes the node at index pos (0 <= pos <= length).
    static Node insertAt(Node head, int pos, int v) {
        Node dummy = new Node(0, head);
        Node prev = dummy;                         // dummy is "index -1"
        for (int i = 0; i < pos; i++) prev = prev.next;
        prev.next = new Node(v, prev.next);
        return dummy.next;
    }

    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int n = (int) in.nval;
        Node dummy = new Node(0, null);
        Node tail = dummy;
        for (int i = 0; i < n; i++) {
            in.nextToken();
            tail.next = new Node((int) in.nval, null);
            tail = tail.next;
        }
        in.nextToken();
        int pos = (int) in.nval;
        in.nextToken();
        int v = (int) in.nval;
        Node head = insertAt(dummy.next, pos, v);

        StringBuilder sb = new StringBuilder();
        for (Node cur = head; cur != null; cur = cur.next) sb.append(cur.val).append(" -> ");
        sb.append("null");
        System.out.println(sb);
    }
}
