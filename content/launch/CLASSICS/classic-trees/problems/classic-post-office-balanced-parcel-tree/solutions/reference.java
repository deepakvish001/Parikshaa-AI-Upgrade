import java.io.*;
import java.util.*;

public class Main {
    static class Node {
        int val;
        Node next;
    }

    static Node cur;
    static int[] out;

    static void build(int k, int at) {
        if (k == 0) return;
        int lo = k / 2;
        build(lo, at + 1);
        out[at] = cur.val;  // viz: place
        cur = cur.next;
        build(k - 1 - lo, at + 1 + lo);
    }

    // head is the first node of the sorted list. Return the preorder.
    static int[] balancedPreorder(Node head) {
        int count = 0;
        for (Node p = head; p != null; p = p.next) count++;
        out = new int[count];
        cur = head;
        build(count, 0);
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        Node head = null, tail = null;
        for (int i = 0; i < n; i++) {
            Node node = new Node();
            node.val = in.nextInt();
            if (head == null) head = node;
            else tail.next = node;
            tail = node;
        }
        StringBuilder sb = new StringBuilder();
        for (int x : balancedPreorder(head)) sb.append(x).append(' ');
        System.out.println(sb.toString().trim());
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
