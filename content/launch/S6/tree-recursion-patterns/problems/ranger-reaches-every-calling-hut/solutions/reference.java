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

    static int walk(TreeNode node, int depth, int[] s) {
        if (node == null) return 0;
        int a = walk(node.left, depth + 1, s);
        int b = walk(node.right, depth + 1, s);
        s[0] += a + b;
        if (node.val == 1 && depth > s[1]) s[1] = depth;
        int wanted = (a == 1 || b == 1 || node.val == 1) ? 1 : 0;  // viz: hut
        return wanted;
    }

    // Return the fewest trail walks to visit every hut marked 1, starting at the root.
    static int shortestRound(TreeNode root) {
        int[] s = {0, 0};
        walk(root, 0, s);
        return 2 * s[0] - s[1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m0 = in.nextInt();
        int[] a0 = new int[m0];
        for (int i = 0; i < m0; i++) a0[i] = in.nextInt();
        TreeNode root = build(a0);
        System.out.println(shortestRound(root));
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
