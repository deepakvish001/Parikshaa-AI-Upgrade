import java.io.*;
import java.util.*;

interface CanPrint {
    String printPage(String page);
}

interface CanScan {
    String scanPage(String page);
}

interface CanFax {
    String faxPage(String page, String number);
}

/** The old wide interface: print, scan and fax. */
interface Machine extends CanPrint, CanScan, CanFax {}

class SimplePrinter implements Machine {
    private final String name;

    SimplePrinter(String name) { this.name = name; }

    public String printPage(String page) { return name + " printed " + page; }

    public String scanPage(String page) { return ""; } // this machine cannot scan

    public String faxPage(String page, String number) { return ""; } // this machine cannot fax
}

class CopyMachine implements Machine {
    CopyMachine(String name) {} // TODO

    public String printPage(String page) { return ""; }

    public String scanPage(String page) { return ""; }

    public String faxPage(String page, String number) { return ""; }
}

class OfficeMachine implements Machine {
    private final String name;
    private int scans = 0;

    OfficeMachine(String name) { this.name = name; }

    public String printPage(String page) { return name + " printed " + page; }

    public String scanPage(String page) { return name + " scan " + (++scans) + " " + page; }

    public String faxPage(String page, String number) { return name + " sent " + page + " to " + number; }
}

// ---- The program around your classes. ----
public class Main {
    static String can(Object m) {
        List<String> roles = new ArrayList<>();
        if (m instanceof CanPrint) roles.add("print");
        if (m instanceof CanScan) roles.add("scan");
        if (m instanceof CanFax) roles.add("fax");
        return roles.isEmpty() ? "-" : String.join(" ", roles);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Object> machines = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String what = in.next(), name = in.next();
            Object m = machines.get(name);
            switch (what) {
                case "simple" -> machines.put(name, new SimplePrinter(name));
                case "copy" -> machines.put(name, new CopyMachine(name));
                case "office" -> machines.put(name, new OfficeMachine(name));
                case "can" -> out.append(can(m)).append('\n');
                case "print" -> {
                    String page = in.next();
                    out.append(m instanceof CanPrint p ? p.printPage(page) : "cannot").append('\n');
                }
                case "scan" -> {
                    String page = in.next();
                    out.append(m instanceof CanScan s ? s.scanPage(page) : "cannot").append('\n');
                }
                default -> {
                    String page = in.next(), number = in.next();
                    out.append(m instanceof CanFax f ? f.faxPage(page, number) : "cannot").append('\n');
                }
            }
        }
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
