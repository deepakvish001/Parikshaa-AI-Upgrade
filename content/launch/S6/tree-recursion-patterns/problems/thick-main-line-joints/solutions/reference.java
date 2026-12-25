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

    static int grade(TreeNode node, int[] tally) {
        if (node == null) return 0;
        int a = grade(node.left, tally);
        int b = grade(node.right, tally);
        int g = a == b ? a + 1 : Math.max(a, b);
        tally[g]++;  // viz: grade
        return g;
    }

    // Return the number of joints whose grade equals the grade of the root.
    static int mainLineJoints(TreeNode root) {
        int[] tally = new int[16];
        int top = grade(root, tally);
        return tally[top];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m0 = in.nextInt();
        int[] a0 = new int[m0];
        for (int i = 0; i < m0; i++) a0[i] = in.nextInt();
        TreeNode root = build(a0);
        System.out.println(mainLineJoints(root));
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
