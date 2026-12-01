public class Main {
    // CP style: nodes are indices, nxt[i] is the next index, and -1 means null.
    // The loop guard is the same as fast != null && fast.next != null, written for indices.
    static int cycleStart(int[] nxt, int head) {
        int slow = head, fast = head;
        while (fast != -1 && nxt[fast] != -1) {
            slow = nxt[slow];
            fast = nxt[nxt[fast]];
            if (slow == fast) {
                slow = head;
                while (slow != fast) { slow = nxt[slow]; fast = nxt[fast]; }
                return slow;
            }
        }
        return -1;  // fast fell off the end: no cycle
    }

    public static void main(String[] args) {
        int[][] tests = {
            {1, 2, 3, 4, -1},       // 0 1 2 3 4, then null
            {1, 2, 3, 4, 2},        // 4 points back to 2
            {3, 0, 1, 1},           // 0 3 1 0 3 1 ...: 0 is on the cycle itself
            {-1},                   // one node, no cycle
        };
        for (int[] nxt : tests) {
            int s = cycleStart(nxt, 0);
            System.out.println("n = " + nxt.length + ": " + (s == -1 ? "no cycle" : "cycle starts at index " + s));
        }
    }
}
