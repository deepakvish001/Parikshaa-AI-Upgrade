public class Main {
    // The dry run: a ring of 4 slots. After every operation, print the slots
    // ('.' = free), front, count and the slot where the next push will go.
    static int[] a = new int[4];
    static int n = 4, front = 0, cnt = 0;

    static boolean used(int s) { return (s - front + n) % n < cnt; }  // is slot s between front and rear?

    static void show(String op) {
        StringBuilder b = new StringBuilder(op + " slots [");
        for (int s = 0; s < n; s++) {
            if (s > 0) b.append(' ');
            if (used(s)) b.append(a[s]); else b.append('.');
        }
        b.append("] front=").append(front).append(" count=").append(cnt).append(" rear=").append((front + cnt) % n);
        System.out.println(b);
    }

    public static void main(String[] args) {
        show("start:");
        int[] ops = {1, 2, 3, 0, 0, 4, 5, 6, 7, 0};            // 0 means pop
        for (int x : ops) {
            if (x == 0) {
                int v = a[front];
                front = (front + 1) % n;
                cnt--;
                show("pop " + v + ":");
            } else if (cnt == n) {
                show("push " + x + " FULL:");
            } else {
                a[(front + cnt) % n] = x;
                cnt++;
                show("push " + x + ":");
            }
        }
    }
}
