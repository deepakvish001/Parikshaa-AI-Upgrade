import java.util.ArrayDeque;

public class Main {
    // A queue made of two stacks. Every push pays 3 coins:
    // 1 coin for the push itself, 2 coins saved for later (one move, one pop).
    // The real cost is paid from the bank. If the bank never goes negative,
    // the real total is at most 3 coins per push.
    static ArrayDeque<Integer> inS = new ArrayDeque<>(), outS = new ArrayDeque<>();
    static long bank = 0, realTotal = 0;

    static void push(int x) {
        bank += 3;
        inS.push(x);
        bank -= 1; realTotal += 1;
        System.out.printf("push %d   cost 1   bank %d%n", x, bank);
    }

    static void pop() {
        long cost = 0;
        if (outS.isEmpty()) {
            while (!inS.isEmpty()) {     // move every item once
                outS.push(inS.pop());
                cost++;
            }
        }
        int x = outS.pop();
        cost++;
        bank -= cost; realTotal += cost;
        System.out.printf("pop  -> %d   cost %d   bank %d%n", x, cost, bank);
    }

    public static void main(String[] args) {
        for (int x = 1; x <= 4; x++) push(x);
        pop(); pop();
        push(5); push(6);
        pop(); pop(); pop(); pop();
        System.out.printf("pushes 6, real total %d, paid 18%n", realTotal);
    }
}
