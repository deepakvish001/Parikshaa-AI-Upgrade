import java.io.*;
import java.util.*;

public class Main {
    // The natural recursive close: close every child, then leave the parent's set. But the child
    // removes itself from kids[v] while the for-each of close(v) is still walking kids[v]. A
    // HashSet is the keySet of a HashMap inside, and its iterator is fail-fast: the next step
    // throws ConcurrentModificationException as soon as a closed record has 2 alive children.
    static int[] par;
    static HashSet<Integer>[] kids;
    static boolean[] alive;
    static long aliveCount;

    static int close(int v) {
        alive[v] = false;
        int removed = 1;
        for (int c : kids[v]) removed += close(c);
        kids[v].clear();
        if (par[v] != 0) kids[par[v]].remove(v);
        return removed;
    }

    @SuppressWarnings("unchecked")
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int n = (int) in.nval;
        in.nextToken();
        int m = (int) in.nval;
        par = new int[n + 1];
        kids = new HashSet[n + 1];
        alive = new boolean[n + 1];
        for (int i = 1; i <= n; i++) {
            kids[i] = new HashSet<>();
            alive[i] = true;
        }
        for (int i = 1; i <= n; i++) {
            in.nextToken();
            par[i] = (int) in.nval;
            if (par[i] != 0) kids[par[i]].add(i);
        }
        aliveCount = n;
        StringBuilder sb = new StringBuilder();
        while (m-- > 0) {
            in.nextToken();
            int t = (int) in.nval;
            long res;
            if (t == 2) res = aliveCount;
            else {
                in.nextToken();
                int v = (int) in.nval;
                if (t == 3) res = kids[v].size();
                else if (!alive[v]) res = 0;
                else {
                    res = close(v);
                    aliveCount -= res;
                }
            }
            sb.append(res).append('\n');
        }
        System.out.print(sb);
    }
}
