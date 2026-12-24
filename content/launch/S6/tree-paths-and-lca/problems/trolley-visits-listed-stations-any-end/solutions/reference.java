import java.io.*;
import java.util.*;

public class Main {
    static class TreeNode {
        int val;
        TreeNode left, right;
        TreeNode(int v) { val = v; }
    }

    // a is the level order, -1 for no child
    static TreeNode build(int[] a) {
        TreeNode root = new TreeNode(a[0]);
        ArrayList<TreeNode> q = new ArrayList<>();
        q.add(root);
        int i = 1;
        for (int h = 0; h < q.size(); h++) {
            TreeNode node = q.get(h);
            if (i < a.length && a[i] != -1) q.add(node.left = new TreeNode(a[i]));
            i++;
            if (i < a.length && a[i] != -1) q.add(node.right = new TreeNode(a[i]));
            i++;
        }
        return root;
    }

    static final int LIMIT = 100001;

    // fills up[] with parent numbers (0 for the top) and returns the numbers from the top downwards
    static ArrayList<Integer> scan(TreeNode root, int[] up) {
        ArrayList<TreeNode> q = new ArrayList<>();
        ArrayList<Integer> order = new ArrayList<>();
        q.add(root);
        order.add(root.val);
        up[root.val] = 0;
        for (int h = 0; h < q.size(); h++) {
            TreeNode node = q.get(h);
            for (TreeNode child : new TreeNode[] {node.left, node.right}) {
                if (child == null) continue;
                up[child.val] = node.val;
                q.add(child);
                order.add(child.val);
            }
        }
        return order;
    }

    // the numbers directly joined to every number
    static List<List<Integer>> links(int[] up, ArrayList<Integer> order) {
        List<List<Integer>> near = new ArrayList<>();
        for (int i = 0; i < LIMIT; i++) near.add(new ArrayList<>(0));
        for (int i = 1; i < order.size(); i++) {
            int v = order.get(i);
            near.get(v).add(up[v]);
            near.get(up[v]).add(v);
        }
        return near;
    }

    // Return the length of the shortest walk from s that visits all wanted nodes and may end anywhere.
    static int shortestRide(TreeNode root, int s, int[] wanted) {
        int[] up = new int[LIMIT];
        ArrayList<Integer> order = scan(root, up);
        List<List<Integer>> near = links(up, order);
        int[] back = new int[LIMIT], far = new int[LIMIT];
        Arrays.fill(far, -1);
        far[s] = 0;
        ArrayList<Integer> q = new ArrayList<>();
        q.add(s);
        for (int h = 0; h < q.size(); h++) {
            int v = q.get(h);
            for (int w : near.get(v))
                if (far[w] < 0) {
                    far[w] = far[v] + 1;
                    back[w] = v;
                    q.add(w);
                }
        }
        boolean[] needed = new boolean[LIMIT];
        needed[s] = true;
        int used = 0, longest = 0;
        for (int target : wanted) {
            longest = Math.max(longest, far[target]);
            for (int v = target; !needed[v]; v = back[v]) {
                needed[v] = true;
                used++;  // viz: mark
            }
        }
        return 2 * used - longest;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        int[] a = new int[m];
        for (int i = 0; i < m; i++) a[i] = in.nextInt();
        TreeNode root = build(a);
        int s = in.nextInt();
        int[] wanted = new int[in.nextInt()];
        for (int i = 0; i < wanted.length; i++) wanted[i] = in.nextInt();
        System.out.println(shortestRide(root, s, wanted));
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
