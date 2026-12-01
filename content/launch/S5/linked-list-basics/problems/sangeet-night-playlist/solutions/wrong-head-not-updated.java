import java.io.*;
import java.util.*;

public class Main {
    static class Node {
        int song;
        Node next;
        Node(int song) { this.song = song; }
    }

    // No dummy: prev is null when cur is the first song.
    static Node head = null, prev = null, cur = null;

    static void addAfter(int x) {
        Node node = new Node(x);
        if (cur == null) {
            head = node;
            prev = null;
            cur = node;
            return;
        }
        node.next = cur.next;
        cur.next = node;
    }

    static void deleteCurrent() {
        if (cur == null) return;
        if (prev == null) {
            cur = cur.next;  // BUG: the first song is removed, but head still points to it
        } else {
            prev.next = cur.next;
            cur = cur.next;
        }
        if (cur == null) {
            prev = null;
            cur = head;
        }
    }

    static void moveNext() {
        if (cur == null) return;
        if (cur.next == null) {
            prev = null;
            cur = head;
        } else {
            prev = cur;
            cur = cur.next;
        }
    }

    static void goFirst() {
        if (cur == null) return;
        prev = null;
        cur = head;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        Node last = null;
        for (int i = 0; i < n; i++) {
            Node node = new Node(in.nextInt());
            if (last == null) head = node;
            else last.next = node;
            last = node;
        }
        cur = head;
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String c = in.next();
            if (c.equals("add")) addAfter(in.nextInt());
            else if (c.equals("del")) deleteCurrent();
            else if (c.equals("next")) moveNext();
            else goFirst();
            out.append(cur != null ? cur.song : 0).append('\n');
        }
        if (head == null) {
            out.append("EMPTY\n");
        } else {
            for (Node k = head; k != null; k = k.next) out.append(k.song).append(k.next != null ? ' ' : '\n');
        }
        System.out.print(out);
    }
}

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
