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
    // Return, for every village asked about, the first dead-end village served after it, or -1.
    static List<Integer> nextDeadEnds(TreeNode root, int[] queries) {
        int[] after = new int[100000];
        Arrays.fill(after, -1);
        ArrayList<Integer> waiting = new ArrayList<>();
        ArrayDeque<TreeNode> st = new ArrayDeque<>();
        TreeNode node = root;
        while (node != null || !st.isEmpty()) {
            while (node != null) {
                st.push(node);
                node = node.left;
            }
            node = st.pop();
            if (node.left == null && node.right == null) {
                for (int u : waiting) after[u] = node.val;
                waiting.clear();
            }
            waiting.add(node.val);  // viz: take
            node = node.right;
        }
        List<Integer> answer = new ArrayList<>();
        for (int x : queries) answer.add(after[x]);
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        int[] a = new int[m];
        for (int i = 0; i < m; i++) a[i] = in.nextInt();
        int[] queries = new int[in.nextInt()];
        for (int i = 0; i < queries.length; i++) queries[i] = in.nextInt();
        TreeNode root = build(a);
        StringBuilder sb = new StringBuilder();
        for (int v : nextDeadEnds(root, queries)) sb.append(v).append(' ');
        System.out.println(sb.toString().trim());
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
