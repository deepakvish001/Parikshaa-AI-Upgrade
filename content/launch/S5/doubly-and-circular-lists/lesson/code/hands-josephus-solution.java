import java.io.*;
import java.util.*;

public class Main {
    static class Node {
        int val;
        Node next;
        Node(int val) { this.val = val; }
    }

    // People 1..n stand in a circle. Start counting at person 1. Every k-th person leaves,
    // and counting goes on from the next person. Return the people in the order they leave;
    // the last one in the array is the survivor. Use a circular singly list.
    static int[] eliminationOrder(int n, int k) {
        Node first = new Node(1), last = first;
        for (int v = 2; v <= n; v++) { last.next = new Node(v); last = last.next; }
        last.next = first;               // close the circle
        int[] order = new int[n];
        int idx = 0;
        Node prev = last;                // the node before the current person
        while (prev.next != prev) {
            for (int step = 1; step < k; step++) prev = prev.next;
            Node out = prev.next;
            prev.next = out.next;        // unlink
            order[idx++] = out.val;
        }
        order[idx] = prev.val;           // the survivor
        return order;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken());
        int k = Integer.parseInt(st.nextToken());
        int[] order = eliminationOrder(n, k);
        StringBuilder sb = new StringBuilder("out:");
        for (int i = 0; i < n - 1; i++) sb.append(' ').append(order[i]);
        sb.append("\nsurvivor: ").append(order[n - 1]).append('\n');
        System.out.print(sb);
    }
}
