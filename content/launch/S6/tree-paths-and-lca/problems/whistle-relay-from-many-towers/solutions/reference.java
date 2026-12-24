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

    // distances from start; last[0] gets the last node reached
    static int[] search(List<List<Integer>> near, int start, int[] last) {
        int[] far = new int[LIMIT];
        Arrays.fill(far, -1);
        far[start] = 0;
        ArrayList<Integer> q = new ArrayList<>();
        q.add(start);
        for (int h = 0; h < q.size(); h++) {
            int v = q.get(h);
            for (int w : near.get(v))
                if (far[w] < 0) {
                    far[w] = far[v] + 1;
                    q.add(w);
                }
        }
        last[0] = q.get(q.size() - 1);
        return far;
    }

    // Return, for every start node, the distance to the node farthest from it.
    static int[] hearTimes(TreeNode root, int[] starts) {
        int[] up = new int[LIMIT];
        ArrayList<Integer> order = scan(root, up);
        List<List<Integer>> near = links(up, order);
        int[] end = new int[1];
        search(near, order.get(0), end);
        int[] fromFirst = search(near, end[0], end);
        int[] fromSecond = search(near, end[0], new int[1]);
        int[] answer = new int[starts.length];
        for (int i = 0; i < starts.length; i++) {
            answer[i] = Math.max(fromFirst[starts[i]], fromSecond[starts[i]]);  // viz: ask
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        int[] a = new int[m];
        for (int i = 0; i < m; i++) a[i] = in.nextInt();
        TreeNode root = build(a);
        int[] starts = new int[in.nextInt()];
        for (int i = 0; i < starts.length; i++) starts[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int v : hearTimes(root, starts)) out.append(v).append(' ');
        System.out.println(out.toString().trim());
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
