import java.io.*;
import java.util.*;

class Doctor {
    private final String name;
    private final int limit;
    private final List<Patient> patients = new ArrayList<>();

    Doctor(String name, int limit) {
        this.name = name;
        this.limit = limit;
    }

    String name() { return name; }

    List<Patient> patients() { return new ArrayList<>(patients); }

    String accept(Patient patient) {
        if (patient.doctor() == this) return "same";
        if (patients.size() >= limit) return "full";
        patient.leave();
        patients.add(patient);
        patient.setDoctor(this);
        return "ok";
    }

    boolean release(Patient patient) {
        if (patient.doctor() != this) return false;
        patients.remove(patient);
        patient.setDoctor(null);
        return true;
    }

    int handOver(Doctor other) {
        int went = 0;
        for (Patient p : patients()) if (other.accept(p).equals("ok")) went++;
        return went;
    }
}

class Patient {
    private final String name;
    private Doctor doctor;

    Patient(String name) { this.name = name; }

    String name() { return name; }

    Doctor doctor() { return doctor; }

    String moveTo(Doctor next) { return next.accept(this); }

    boolean leave() { return doctor != null && doctor.release(this); }

    void setDoctor(Doctor next) { doctor = next; } // only for Doctor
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
