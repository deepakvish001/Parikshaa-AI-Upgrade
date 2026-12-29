#include <bits/stdc++.h>
using namespace std;

class Patient;

class Doctor {
    string label;
    int limit;
    vector<Patient*> list;

public:
    Doctor(const string& name, int limit) : label(name), limit(limit) {}
    string name() const { return label; }
    vector<Patient*> patients() const { return list; }
    string accept(Patient* patient);
    bool release(Patient* patient);
    int handOver(Doctor* other);
};

class Patient {
    string label;
    Doctor* mine = nullptr;
    friend class Doctor;

public:
    explicit Patient(const string& name) : label(name) {}
    string name() const { return label; }
    Doctor* doctor() const { return mine; }
    string moveTo(Doctor* doctor) { return doctor->accept(this); }
    bool leave() { return mine && mine->release(this); }
};

string Doctor::accept(Patient* patient) {
    if (patient->mine == this) return "same";
    if ((int)list.size() >= limit) return "full";
    patient->leave();
    list.push_back(patient);
    patient->mine = this;
    return "ok";
}

bool Doctor::release(Patient* patient) {
    if (patient->mine != this) return false;
    list.erase(find(list.begin(), list.end(), patient));
    patient->mine = nullptr;
    return true;
}

int Doctor::handOver(Doctor* other) {
    int went = 0;
    for (Patient* p : patients()) went += other->accept(p) == "ok";
    return went;
}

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
