import java.io.*;
import java.util.*;

class Vehicle {
    final int plate;

    Vehicle(int plate) {
        this.plate = plate;
    }
}

class Bus extends Vehicle {
    Bus(int plate) {
        super(plate);
    }
}

class AcBus extends Bus {
    AcBus(int plate) {
        super(plate);
    }
}

class Main {
    static <T> int shift(Deque<? extends T> from, Deque<? super T> to, int k) {
        int moved = 0;
        if (from.size() < k) return 0;
        while (moved < k && !from.isEmpty()) {
            T next = from.pollFirst();
            to.addLast(next);
            moved++;
        }
        return moved;
    }

    static void show(StringBuilder out, Deque<? extends Vehicle> line) {
        if (line.isEmpty()) out.append('-');
        String gap = "";
        for (Vehicle v : line) {
            out.append(gap).append(v.plate);
            gap = " ";
        }
        out.append('\n');
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        Deque<AcBus> acGate = new ArrayDeque<>();
        Deque<Bus> gate = new ArrayDeque<>();
        Deque<AcBus> shed = new ArrayDeque<>();
        Deque<Bus> bay = new ArrayDeque<>();
        Deque<Vehicle> ground = new ArrayDeque<>();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String word = in.next();
            if (word.equals("A")) {
                acGate.addLast(new AcBus(in.nextInt()));
            } else if (word.equals("O")) {
                gate.addLast(new Bus(in.nextInt()));
            } else {
                int a = in.nextInt(), b = in.nextInt(), k = in.nextInt();
                int moved;
                switch (a * 10 + b) {
                    case 2: moved = shift(acGate, shed, k); break;
                    case 3: moved = shift(acGate, bay, k); break;
                    case 4: moved = shift(acGate, ground, k); break;
                    case 13: moved = shift(gate, bay, k); break;
                    case 14: moved = shift(gate, ground, k); break;
                    case 20: moved = shift(shed, acGate, k); break;
                    case 23: moved = shift(shed, bay, k); break;
                    case 24: moved = shift(shed, ground, k); break;
                    case 31: moved = shift(bay, gate, k); break;
                    default: moved = shift(bay, ground, k); break;
                }
                out.append(moved).append('\n');
            }
        }
        show(out, acGate);
        show(out, gate);
        show(out, shed);
        show(out, bay);
        show(out, ground);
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
