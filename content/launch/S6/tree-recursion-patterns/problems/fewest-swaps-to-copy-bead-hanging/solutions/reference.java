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

    static final int BIG = 1000000;

    static int cost(TreeNode a, TreeNode b) {
        if (a == null || b == null) return a == b ? 0 : BIG;
        if (a.val != b.val) return BIG;
        int keep = cost(a.left, b.left) + cost(a.right, b.right);
        int turn = 1 + cost(a.left, b.right) + cost(a.right, b.left);
        int best = Math.min(Math.min(keep, turn), BIG);  // viz: pair
        return best;
    }

    // Return the fewest child swaps that turn the first tree into the second, or -1.
    static int fewestSwaps(TreeNode first, TreeNode second) {
        int answer = cost(first, second);
        return answer >= BIG ? -1 : answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m0 = in.nextInt();
        int[] a0 = new int[m0];
        for (int i = 0; i < m0; i++) a0[i] = in.nextInt();
        TreeNode first = build(a0);
        int m1 = in.nextInt();
        int[] a1 = new int[m1];
        for (int i = 0; i < m1; i++) a1[i] = in.nextInt();
        TreeNode second = build(a1);
        System.out.println(fewestSwaps(first, second));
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
