#include <bits/stdc++.h>
using namespace std;

struct Period {
    string subject;
    int start, end;
};

class Timetable {
public:
    explicit Timetable(const vector<shared_ptr<Period>>& periods) {} // TODO
    string at(int minute) const { return ""; }
    int busy() const { return 0; }
    vector<shared_ptr<Period>> periods() const { return {}; }
};

// ---- The program around your classes. ----
void show(const vector<shared_ptr<Period>>& periods) {
    if (periods.empty()) cout << "-";
    for (size_t i = 0; i < periods.size(); i++)
        cout << (i ? " " : "") << periods[i]->subject << ":" << periods[i]->start << "-" << periods[i]->end;
    cout << "\n";
}

void setTimes(const vector<shared_ptr<Period>>& periods, size_t i, int start, int end) {
    if (i > periods.size()) return;
    periods[i - 1]->start = start;
    periods[i - 1]->end = end;
}

int main() {
    int q;
    cin >> q;
    vector<shared_ptr<Period>> draft;
    auto table = make_unique<Timetable>(draft);
    while (q--) {
        string name, subject;
        int a, b, i;
        cin >> name;
        if (name == "put") { cin >> subject >> a >> b; draft.push_back(make_shared<Period>(Period{subject, a, b})); }
        else if (name == "edit") { cin >> i >> a >> b; setTimes(draft, i, a, b); }
        else if (name == "smudge") { cin >> i >> a >> b; setTimes(table->periods(), i, a, b); }
        else if (name == "drop") { cin >> i; if (i <= (int)draft.size()) draft.erase(draft.begin() + i - 1); }
        else if (name == "build") {
            try {
                table = make_unique<Timetable>(draft);
                cout << "ok\n";
            } catch (const invalid_argument&) {
                cout << "error\n";
            }
        }
        else if (name == "at") { cin >> a; cout << table->at(a) << "\n"; }
        else if (name == "busy") cout << table->busy() << "\n";
        else show(name == "draft" ? draft : table->periods());
    }
}
