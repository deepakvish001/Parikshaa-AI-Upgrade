import java.io.*;
import java.util.*;

public class Main {
    // a piece is {drives, dx, dy, turn, minX, maxX, minY, maxY}
    static long[] turnBy(long x, long y, long r) {
        if (r == 1) return new long[] {y, -x};
        if (r == 2) return new long[] {-x, -y};
        if (r == 3) return new long[] {-y, x};
        return new long[] {x, y};
    }

    static long[] joinPieces(long[] a, long[] b) {
        long[] s = turnBy(b[1], b[2], a[3]), p = turnBy(b[4], b[6], a[3]), q = turnBy(b[5], b[7], a[3]);
        return new long[] {a[0] + b[0], a[1] + s[0], a[2] + s[1], (a[3] + b[3]) % 4,
            Math.min(a[4], a[1] + Math.min(p[0], q[0])), Math.max(a[5], a[1] + Math.max(p[0], q[0])),
            Math.min(a[6], a[2] + Math.min(p[1], q[1])), Math.max(a[7], a[2] + Math.max(p[1], q[1]))};
    }

    static long[] repeatPiece(long[] body, long k) {
        if (body[3] == 0) {
            long farX = (k - 1) * body[1], farY = (k - 1) * body[2];
            return new long[] {k * body[0], k * body[1], k * body[2], 0,
                Math.min(body[4], body[4] + farX), Math.max(body[5], body[5] + farX),
                Math.min(body[6], body[6] + farY), Math.max(body[7], body[7] + farY)};
        }
        long period = body[3] == 2 ? 2 : 4;
        long[] whole = new long[8], rest = new long[8];
        for (long copy = 0; copy < Math.min(k, period); copy++) {
            if (copy == k % period) rest = whole;
            whole = joinPieces(whole, body);
        }
        if (k < period) rest = whole;
        return new long[] {k * body[0], rest[1], rest[2], k * body[3] % 4, whole[4], whole[5], whole[6], whole[7]};
    }

    static class Node {
        List<Integer> kids = new ArrayList<>();
        List<long[]> sums = new ArrayList<>();
        long k;

        Node(long k) {
            this.k = k;
            sums.add(new long[8]);
        }

        long[] last() {
            return sums.get(sums.size() - 1);
        }
    }

    static List<Long> craneProgram(String program, long[] times) {
        List<Node> nodes = new ArrayList<>();
        List<Node> stack = new ArrayList<>();
        stack.add(new Node(1));
        long number = 0;
        for (int at = 0; at < program.length(); at++) {
            char ch = program.charAt(at);
            if (ch >= '0' && ch <= '9') {
                number = number * 10 + (ch - '0');
                continue;
            }
            if (ch == '(') {
                stack.add(new Node(number));
                number = 0;
                continue;
            }
            int child = -1;
            long[] piece = new long[8];
            if (ch == ')') {
                Node done = stack.remove(stack.size() - 1);
                piece = repeatPiece(done.last(), done.k);
                nodes.add(done);
                child = nodes.size() - 1;
            } else if (ch == 'F') {
                piece[0] = piece[2] = piece[7] = 1;
            } else {
                piece[3] = ch == 'R' ? 1 : 3;
            }
            Node top = stack.get(stack.size() - 1);
            top.kids.add(child);
            top.sums.add(joinPieces(top.last(), piece));  // viz: join
        }
        nodes.add(stack.get(0));
        long[] all = stack.get(0).last();
        List<Long> answer = new ArrayList<>(List.of(all[4], all[5], all[6], all[7]));
        for (long t : times) {
            long x = 0, y = 0, h = 0;
            Node node = stack.get(0);
            while (t > 0) {
                int low = 0, high = node.sums.size();
                while (low < high) {
                    int mid = (low + high) / 2;
                    if (node.sums.get(mid)[0] < t) low = mid + 1;
                    else high = mid;
                }
                long[] before = node.sums.get(low - 1);
                long[] s = turnBy(before[1], before[2], h);
                x += s[0];
                y += s[1];
                h = (h + before[3]) % 4;
                t -= before[0];
                int child = node.kids.get(low - 1);
                if (child < 0) {
                    s = turnBy(0, 1, h);
                    x += s[0];
                    y += s[1];
                    break;
                }
                node = nodes.get(child);
                long[] body = node.last();
                long full = (t - 1) / body[0];
                t -= full * body[0];
                if (body[3] == 0) {
                    s = turnBy(body[1], body[2], h);
                    x += full * s[0];
                    y += full * s[1];
                } else {
                    for (int copy = 0; copy < full % 4; copy++) {
                        s = turnBy(body[1], body[2], h);
                        x += s[0];
                        y += s[1];
                        h = (h + body[3]) % 4;
                    }
                }
            }
            answer.add(x);  // viz: answer
            answer.add(y);
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String program = in.next();
        int q = in.nextInt();
        long[] times = new long[q];
        for (int i = 0; i < q; i++) times[i] = in.nextLong();
        List<Long> answer = craneProgram(program, times);
        StringBuilder out = new StringBuilder();
        out.append(answer.get(0)).append(' ').append(answer.get(1)).append(' ').append(answer.get(2)).append(' ').append(answer.get(3)).append('\n');
        for (int i = 4; i < answer.size(); i += 2) out.append(answer.get(i)).append(' ').append(answer.get(i + 1)).append('\n');
        System.out.print(out);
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
