import java.io.*;
import java.util.*;

class Power {
    private final String pc;
    boolean works = true;

    Power(String pc) { this.pc = pc; }

    boolean turnOn() {
        System.out.println(pc + " power on");
        return works;
    }

    void turnOff() { System.out.println(pc + " power off"); }
}

class Memory {
    private final String pc;
    int good = 512;

    Memory(String pc) { this.pc = pc; }

    int check() {
        System.out.println(pc + " memory check");
        return good;
    }
}

class Disk {
    private final String pc;
    final String[] sectors = {"", ""};

    Disk(String pc) { this.pc = pc; }

    String read(int sector) {
        System.out.println(pc + " disk read " + sector);
        return sectors[sector];
    }
}

class Cpu {
    private final String pc;
    boolean works = true;

    Cpu(String pc) { this.pc = pc; }

    boolean run(String system, int mb) {
        System.out.println(pc + " cpu run " + system + " " + mb);
        return works;
    }

    void halt() { System.out.println(pc + " cpu halt"); }
}

class Computer {
    Computer(Power power, Memory memory, Disk disk, Cpu cpu, int need) {} // TODO

    String boot() { return ""; }

    boolean shutDown() { return false; }
}

// ---- The program around your classes. ----
class Desk {
    final Power power;
    final Memory memory;
    final Disk disk;
    final Cpu cpu;
    final Computer computer;

    Desk(String name, int need) {
        power = new Power(name);
        memory = new Memory(name);
        disk = new Disk(name);
        cpu = new Cpu(name);
        computer = new Computer(power, memory, disk, cpu, need);
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        Map<String, Desk> desks = new HashMap<>();
        Desk at = null;
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "pc" -> {
                    String name = in.next();
                    at = new Desk(name, in.nextInt());
                    desks.put(name, at);
                }
                case "use" -> at = desks.get(in.next());
                case "power" -> at.power.works = in.nextInt() == 1;
                case "cpu" -> at.cpu.works = in.nextInt() == 1;
                case "memory" -> at.memory.good = in.nextInt();
                case "disk" -> {
                    int sector = in.nextInt();
                    at.disk.sectors[sector] = in.next();
                }
                case "wipe" -> at.disk.sectors[in.nextInt()] = "";
                case "boot" -> System.out.println(at.computer.boot());
                default -> System.out.println(at.computer.shutDown() ? "off" : "refused");
            }
        }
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
