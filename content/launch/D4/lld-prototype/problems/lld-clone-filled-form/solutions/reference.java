import java.io.*;
import java.util.*;

interface Office {
    String addressOf(String school);
}

class Form {
    private String name = "-";
    private int grade = 0;
    private final String school, address;

    Form(Office office, String school) {
        this.school = school;
        this.address = office.addressOf(school);
    }

    private Form(Form other) {
        name = other.name;
        grade = other.grade;
        school = other.school;
        address = other.address;
    }

    void setName(String name) { this.name = name; }

    void setGrade(int grade) { this.grade = grade; }

    String text() { return name + " " + grade + " " + school + " " + address; }

    public Form clone() { return new Form(this); }
}

// ---- The program around your classes. ----
class CityOffice implements Office {
    final Map<String, String> places = new HashMap<>();
    int calls = 0;

    public String addressOf(String school) {
        calls++;
        return places.getOrDefault(school, "main-road");
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        CityOffice office = new CityOffice();
        List<Form> forms = new ArrayList<>();
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "fill" -> forms.add(new Form(office, in.next()));
                case "clone" -> forms.add(forms.get(in.nextInt() - 1).clone());
                case "name" -> forms.get(in.nextInt() - 1).setName(in.next());
                case "grade" -> forms.get(in.nextInt() - 1).setGrade(in.nextInt());
                case "text" -> out.append(forms.get(in.nextInt() - 1).text()).append('\n');
                case "move" -> office.places.put(in.next(), in.next());
                default -> out.append(office.calls).append('\n');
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
