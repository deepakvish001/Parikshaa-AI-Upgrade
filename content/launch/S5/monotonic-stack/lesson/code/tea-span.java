import java.util.*;

public class Main {
    // A tea stall writes down the cups it sold each day. For each new day, the span is
    // the number of days in a row, ending today, with sales at most today's.
    // The days come one at a time, so we keep a stack of (cups, span) pairs,
    // stored as two int arrays and one top pointer: no boxing, no small objects.
    static class SpanCounter {
        int[] cupsSt = new int[16], spanSt = new int[16];
        int top = 0;  // number of pairs on the stack
        int next(int cups) {
            int span = 1;  // today itself
            while (top > 0 && cupsSt[top - 1] <= cups) {
                span += spanSt[top - 1];  // that day already covers its own run
                top--;
            }
            if (top == cupsSt.length) {  // grow both arrays when they are full
                cupsSt = Arrays.copyOf(cupsSt, top * 2);
                spanSt = Arrays.copyOf(spanSt, top * 2);
            }
            cupsSt[top] = cups;
            spanSt[top] = span;
            top++;
            return span;
        }
    }

    public static void main(String[] args) {
        StringBuilder out = new StringBuilder();
        int[] cups = {30, 25, 28, 28, 40, 22, 35, 50};
        SpanCounter sc = new SpanCounter();
        for (int d = 0; d < cups.length; d++) {
            int span = sc.next(cups[d]);
            out.append("day ").append(d).append(": ").append(cups[d]).append(" cups, span ").append(span)
               .append(", stack size ").append(sc.top).append("\n");
        }

        // 1000000 days of rising sales: every day pops the day before it.
        SpanCounter up = new SpanCounter();
        int last = 0;
        for (int d = 1; d <= 1000000; d++) last = up.next(d);
        out.append("1000000 rising days: last span = ").append(last).append(", stack size = ").append(up.top).append("\n");

        // 1000000 days of falling sales: nothing is ever popped.
        SpanCounter down = new SpanCounter();
        long total = 0;
        for (int d = 1000000; d >= 1; d--) total += down.next(d);
        out.append("1000000 falling days: sum of spans = ").append(total).append(", stack size = ").append(down.top).append("\n");
        System.out.print(out);
    }
}
