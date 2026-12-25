import java.io.*;
import java.util.*;

public class Main {
    static int[] head, next, to, holder, job;
    static boolean[] seen;

    static boolean place(int a) {
        for (int e = head[a]; e >= 0; e = next[e]) {
            int b = to[e];
            if (seen[b]) continue;
            seen[b] = true;
            if (holder[b] == 0 || place(holder[b])) {
                holder[b] = a;
                job[a] = b;
                return true;
            }
        }
        return false;
    }

    static int reach(int count, int[] first, int[] link, int[] end, int[] mine, int[] other) {
        boolean[] found = new boolean[count + 1];
        int[] todo = new int[count + 1];
        int size = 0;
        for (int x = 1; x <= count; x++)
            if (mine[x] == 0) {
                found[x] = true;
                todo[size++] = x;
            }
        for (int i = 0; i < size; i++)
            for (int e = first[todo[i]]; e >= 0; e = link[e]) {
                int z = other[end[e]];
                if (z != 0 && !found[z]) {
                    found[z] = true;
                    todo[size++] = z;
                }
            }
        return size;
    }

    // pair i: karigar who[i] can do order what[i]. Return the number of useful lessons.
    static long countLessons(int p, int q, int[] who, int[] what) {
        int m = who.length;
        head = new int[p + 1];
        next = new int[m];
        to = new int[m];
        int[] back = new int[q + 1], link = new int[m], from = new int[m];
        Arrays.fill(head, -1);
        Arrays.fill(back, -1);
        for (int i = 0; i < m; i++) {
            to[i] = what[i];
            next[i] = head[who[i]];
            head[who[i]] = i;
            from[i] = who[i];
            link[i] = back[what[i]];
            back[what[i]] = i;
        }
        holder = new int[q + 1];
        job = new int[p + 1];
        boolean grew = true;
        while (grew) {
            grew = false;
            seen = new boolean[q + 1];
            for (int a = 1; a <= p; a++)
                if (job[a] == 0 && place(a))
                    grew = true;  // viz: match
        }
        long freeSide = reach(p, head, next, to, job, holder);  // viz: left
        long orderSide = reach(q, back, link, from, holder, job);  // viz: right
        return freeSide * orderSide;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int p = in.nextInt(), q = in.nextInt(), m = in.nextInt();
        int[] who = new int[m], what = new int[m];
        for (int i = 0; i < m; i++) {
            who[i] = in.nextInt();
            what[i] = in.nextInt();
        }
        System.out.println(countLessons(p, q, who, what));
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
