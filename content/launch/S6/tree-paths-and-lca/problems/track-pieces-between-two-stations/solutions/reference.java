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

    // Return the number of edges on the path between nodes a and b.
    static int piecesBetween(TreeNode root, int a, int b) {
        int[] up = new int[LIMIT];
        scan(root, up);
        int[] stepsFromA = new int[LIMIT];
        Arrays.fill(stepsFromA, -1);
        int step = 0;
        for (int v = a; v != 0; v = up[v]) {
            stepsFromA[v] = step++;  // viz: mark
        }
        int v = b, total = 0;
        while (stepsFromA[v] < 0) {
            v = up[v];
            total++;  // viz: climb
        }
        return total + stepsFromA[v];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        int[] a = new int[m];
        for (int i = 0; i < m; i++) a[i] = in.nextInt();
        TreeNode root = build(a);
        int x = in.nextInt(), y = in.nextInt();
        System.out.println(piecesBetween(root, x, y));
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
