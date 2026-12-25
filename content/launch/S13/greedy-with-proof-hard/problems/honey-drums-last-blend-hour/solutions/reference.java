import java.io.*;
import java.util.*;

public class Main {
    // type[i] is 1 (add) or 2 (take out), hour[i] is the ready hour. Return the q answers.
    static int[] finishHours(int k, int[] type, int[] hour) {
        int top = 0;
        for (int a : hour) top = Math.max(top, a);
        int room = top + 40;
        int[] digit = new int[room];
        boolean[] listed = new boolean[room];
        PriorityQueue<Integer> heap = new PriorityQueue<>(Collections.reverseOrder());
        int[] answers = new int[type.length];
        for (int i = 0; i < type.length; i++) {
            int place = hour[i], step = type[i] == 1 ? 1 : -1;
            digit[place] += step;
            while (Math.abs(digit[place]) == k) {
                digit[place] = 0;
                place++;
                digit[place] += step;
            }
            if (digit[place] != 0 && !listed[place]) {
                listed[place] = true;
                heap.add(place);
            }
            int answer;
            while (true) {
                while (digit[heap.peek()] == 0) listed[heap.poll()] = false;
                int high = heap.peek();
                if (digit[high] > 1) {
                    answer = high + 1;
                    break;
                }
                heap.poll();
                while (!heap.isEmpty() && digit[heap.peek()] == 0) listed[heap.poll()] = false;
                int low = heap.isEmpty() ? -1 : heap.peek();
                if (low >= 0 && low == high - 1 && digit[low] < 0) {
                    // 1 at place high is k at place low: the top digit goes away
                    digit[high] = 0;
                    listed[high] = false;
                    digit[low] += k;
                    continue;
                }
                heap.add(high);
                answer = low < 0 || digit[low] < 0 ? high : high + 1;
                break;
            }
            answers[i] = answer;  // viz: change
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt(), q = in.nextInt();
        int[] type = new int[q], hour = new int[q];
        for (int i = 0; i < q; i++) {
            type[i] = in.nextInt();
            hour[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int x : finishHours(k, type, hour)) out.append(x).append('\n');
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
