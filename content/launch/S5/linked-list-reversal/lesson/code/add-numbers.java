public class Main {
    static class Node {
        int val;
        Node next;
        Node(int val, Node next) { this.val = val; this.next = next; }
    }

    // Digits most significant first: "7243" -> 7 -> 2 -> 4 -> 3.
    static Node fromString(String s) {
        Node dummy = new Node(0, null);
        Node tail = dummy;
        for (char c : s.toCharArray()) { tail.next = new Node(c - '0', null); tail = tail.next; }
        return dummy.next;
    }

    static String digits(Node head) {
        StringBuilder sb = new StringBuilder();
        for (Node cur = head; cur != null; cur = cur.next) sb.append((char) ('0' + cur.val));
        return sb.toString();
    }

    static Node reverseList(Node head) {
        Node prev = null;
        while (head != null) { Node next = head.next; head.next = prev; prev = head; head = next; }
        return prev;
    }

    // Reverse both so the ones digits come first, add with a carry, build the answer
    // by pushing each new digit at the FRONT (so it comes out most significant first),
    // then reverse the inputs back.
    static Node addNumbers(Node a, Node b) {
        a = reverseList(a);
        b = reverseList(b);
        Node result = null;
        int carry = 0;
        for (Node p = a, q = b; p != null || q != null || carry != 0; ) {
            int sum = carry;
            if (p != null) { sum += p.val; p = p.next; }
            if (q != null) { sum += q.val; q = q.next; }
            result = new Node(sum % 10, result);   // push front
            carry = sum / 10;
        }
        reverseList(a);                            // restore the inputs
        reverseList(b);
        return result;
    }

    public static void main(String[] args) {
        String[][] tests = {{"7243", "564"}, {"999", "1"}, {"0", "0"}, {"5", "5"},
                            {"123456789123456789", "987654321987654321"}};
        for (String[] t : tests) {
            Node a = fromString(t[0]);
            Node b = fromString(t[1]);
            Node c = addNumbers(a, b);
            System.out.println(digits(a) + " + " + digits(b) + " = " + digits(c));
        }
    }
}
