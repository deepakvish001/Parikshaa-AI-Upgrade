import java.util.*;

public class Main {
    static class Node {
        int val;
        Node next;
        Node(int val, Node next) { this.val = val; this.next = next; }
    }

    // Put a new node in front of head and return the new head.
    static Node pushFront(Node head, int v) {
        // TODO: your code here
        return head;
    }

    // Return the k-th node (k = 1 is head), or null if the chain is shorter than k.
    static Node kth(Node head, int k) {
        // TODO: your code here
        return null;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        Node head = null;
        for (int i = 0; i < n; i++) head = pushFront(head, sc.nextInt());
        int k = sc.nextInt();

        StringBuilder sb = new StringBuilder();
        for (Node cur = head; cur != null; cur = cur.next) sb.append(cur.val).append(" -> ");
        sb.append("null");
        System.out.println(sb);

        Node got = kth(head, k);
        System.out.println(got == null ? "none" : String.valueOf(got.val));
    }
}
