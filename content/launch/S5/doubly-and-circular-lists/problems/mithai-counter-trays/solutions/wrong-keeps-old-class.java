import java.io.*;
import java.util.*;

public class Main {
    // Wrong: an update (put on a key already on the counter) changes the value and makes the
    // tray the most recent, but keeps it in its OLD class list. A tray that became a festival
    // tray can still be evicted as a regular one, and the other way round.
    static int[] tkey, tval, prv, nxt, where;
    static int used = 4, sz = 0, cap = 0;

    static void unlinkNode(int node) {
        nxt[prv[node]] = nxt[node];
        prv[nxt[node]] = prv[node];
    }

    static void addFront(int node, int head) {
        int first = nxt[head];
        prv[node] = head;
        nxt[node] = first;
        prv[first] = node;
        nxt[head] = node;
    }

    static int[] listOf;

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        cap = Integer.parseInt(st.nextToken());
        int q = Integer.parseInt(st.nextToken());
        tkey = new int[q + 4]; tval = new int[q + 4]; prv = new int[q + 4]; nxt = new int[q + 4];
        listOf = new int[q + 4];
        where = new int[100001];
        Arrays.fill(where, -1);
        nxt[0] = 1; prv[1] = 0; nxt[2] = 3; prv[3] = 2;
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            st = new StringTokenizer(br.readLine());
            String op = st.nextToken();
            if (op.equals("get")) {
                int key = Integer.parseInt(st.nextToken());
                int node = where[key];
                if (node == -1) {
                    out.append(-1).append('\n');
                } else {
                    unlinkNode(node);
                    addFront(node, listOf[node]);
                    out.append(tval[node]).append('\n');
                }
            } else {
                int key = Integer.parseInt(st.nextToken());
                int value = Integer.parseInt(st.nextToken());
                int cls = Integer.parseInt(st.nextToken());
                int node = where[key];
                if (node != -1) {
                    unlinkNode(node);
                    tval[node] = value;
                    addFront(node, listOf[node]);  // the class is not changed
                    continue;
                }
                if (sz == cap) {
                    int tail = nxt[0] != 1 ? 1 : 3;
                    int victim = prv[tail];
                    unlinkNode(victim);
                    where[tkey[victim]] = -1;
                    sz--;
                }
                node = used++;
                tkey[node] = key;
                tval[node] = value;
                listOf[node] = cls == 1 ? 0 : 2;
                addFront(node, listOf[node]);
                where[key] = node;
                sz++;
            }
        }
        System.out.print(out);
    }
}
