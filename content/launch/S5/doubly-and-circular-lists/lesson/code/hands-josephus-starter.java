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
        // TODO: build the circle 1..n (last.next = first), keep prev on the node before
        // the current person, step k - 1 times, unlink prev.next, record it; repeat
        // until prev.next == prev, then record the survivor
        int[] order = new int[n];
        for (int i = 0; i < n; i++) order[i] = i + 1;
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
