import java.io.*;
import java.util.*;

public class Main {
    static class Node {
        char c;
        Node prev, next;
        Node(char c) { this.c = c; }
    }

    // No sentinels: head is the first letter (or null), left is the letter left of the
    // cursor (null when the cursor is at the start).
    static Node head = null, left = null;

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        for (int i = 0; i < n; i++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            String cmd = st.nextToken();
            if (cmd.equals("I")) {
                Node x = new Node(st.nextToken().charAt(0));
                Node after = (left == null) ? head : left.next;
                x.prev = left;
                x.next = after;
                if (left == null) head = x; else left.next = x;
                if (after != null) after.prev = x;
                left = x;
            } else if (cmd.equals("B")) {
                // Wrong: no check for "cursor at the start". When left is null,
                // left.prev throws NullPointerException.
                Node before = left.prev, after = left.next;
                if (before == null) head = after; else before.next = after;
                if (after != null) after.prev = before;
                left = before;
            } else if (cmd.equals("L")) {
                if (left != null) left = left.prev;
            } else {
                Node after = (left == null) ? head : left.next;
                if (after != null) left = after;
            }
        }
        StringBuilder sb = new StringBuilder();
        for (Node p = head; p != null; p = p.next) sb.append(p.c);
        System.out.println(sb.length() == 0 ? "EMPTY" : sb.toString());
    }
}
