#include <bits/stdc++.h>
using namespace std;

class Patient;

class Doctor {
public:
    Doctor(const string& name, int limit) {} // TODO
    string name() const { return ""; }
    vector<Patient*> patients() const { return {}; }
    string accept(Patient* patient) { return ""; }
    bool release(Patient* patient) { return false; }
    int handOver(Doctor* other) { return 0; }
};

class Patient {
public:
    explicit Patient(const string& name) {}
    string name() const { return ""; }
    Doctor* doctor() const { return nullptr; }
    string moveTo(Doctor* doctor) { return ""; }
    bool leave() { return false; }
};

// ---- The program around your classes. ----
int main() {
    map<string, Doctor> doctors;
    map<string, Patient> all;
    auto patient = [&](const string& name) { return &all.try_emplace(name, name).first->second; };
    auto doctor = [&](const string& name) { return &doctors.at(name); };
    int q;
    cin >> q;
    while (q--) {
        string what, a, b;
        cin >> what >> a;
        if (what == "doctor") {
            int limit;
            cin >> limit;
            doctors.try_emplace(a, a, limit);
        } else if (what == "patients") {
            auto list = doctor(a)->patients();
            if (list.empty()) cout << "-";
            for (size_t i = 0; i < list.size(); i++) cout << (i ? " " : "") << list[i]->name();
            cout << "\n";
        } else if (what == "whose") {
            Doctor* d = patient(a)->doctor();
            cout << (d ? d->name() : "-") << "\n";
        } else if (what == "leave") {
            cout << (patient(a)->leave() ? "yes" : "no") << "\n";
        } else {
            cin >> b;
            if (what == "accept") cout << doctor(a)->accept(patient(b)) << "\n";
            else if (what == "move") cout << patient(a)->moveTo(doctor(b)) << "\n";
            else if (what == "hand") cout << doctor(a)->handOver(doctor(b)) << "\n";
            else cout << (doctor(a)->release(patient(b)) ? "yes" : "no") << "\n";
        }
    }
}
