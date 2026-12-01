public class Main {
    static class Node {
        int val;
        Node next;
        Node(int val, Node next) { this.val = val; this.next = next; }
    }

    public static void main(String[] args) {
        // 1 -> 2 -> 3 -> 4 -> 5 -> 6, and 6 points back to 3.
        Node[] nodes = new Node[6];
        for (int i = 0; i < 6; i++) nodes[i] = new Node(i + 1, null);
        for (int i = 0; i < 5; i++) nodes[i].next = nodes[i + 1];
        nodes[5].next = nodes[2];
        Node head = nodes[0];
        System.out.println("list: 1 2 3 4 5 6, then 6 -> 3");

        Node slow = head, fast = head;
        System.out.println("start: slow = " + slow.val + ", fast = " + fast.val);
        int step = 0;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
            step++;
            String line = "step " + step + ": slow = " + slow.val + ", fast = " + fast.val;
            if (slow == fast) { System.out.println(line + ": they meet"); break; }
            System.out.println(line);
        }

        slow = head;  // phase 2: back to the head; fast stays at the meeting node
        System.out.println("reset slow to head: slow = " + slow.val + ", fast = " + fast.val);
        while (slow != fast) {
            slow = slow.next;
            fast = fast.next;
            String line = "move both: slow = " + slow.val + ", fast = " + fast.val;
            System.out.println(slow == fast ? line + ": cycle starts at " + slow.val : line);
        }

        int len = 1;
        for (Node cur = slow.next; cur != slow; cur = cur.next) len++;
        System.out.println("cycle length = " + len);
    }
}
