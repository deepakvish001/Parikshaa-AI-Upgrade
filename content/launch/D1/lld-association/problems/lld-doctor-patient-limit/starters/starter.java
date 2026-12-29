import java.io.*;
import java.util.*;

class Doctor {
    Doctor(String name, int limit) {} // TODO

    String name() { return ""; }

    List<Patient> patients() { return new ArrayList<>(); }

    String accept(Patient patient) { return ""; }

    boolean release(Patient patient) { return false; }

    int handOver(Doctor other) { return 0; }
}

class Patient {
    Patient(String name) {}

    String name() { return ""; }

    Doctor doctor() { return null; }

    String moveTo(Doctor doctor) { return ""; }

    boolean leave() { return false; }
}

// ---- The program around your classes. ----
public class Main {
    static final Map<String, Patient> patients = new HashMap<>();

    static Patient patient(String name) { return patients.computeIfAbsent(name, Patient::new); }

    static String word(boolean done) { return done ? "yes" : "no"; }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Doctor> doctors = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String what = in.next(), a = in.next();
            switch (what) {
                case "doctor" -> {
                    doctors.put(a, new Doctor(a, in.nextInt()));
                    continue;
                }
                case "accept" -> out.append(doctors.get(a).accept(patient(in.next())));
                case "move" -> out.append(patient(a).moveTo(doctors.get(in.next())));
                case "hand" -> out.append(doctors.get(a).handOver(doctors.get(in.next())));
                case "release" -> out.append(word(doctors.get(a).release(patient(in.next()))));
                case "leave" -> out.append(word(patient(a).leave()));
                case "patients" -> {
                    List<String> names = new ArrayList<>();
                    for (Patient p : doctors.get(a).patients()) names.add(p.name());
                    out.append(names.isEmpty() ? "-" : String.join(" ", names));
                }
                default -> {
                    Doctor d = patient(a).doctor();
                    out.append(d == null ? "-" : d.name());
                }
            }
            out.append('\n');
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
