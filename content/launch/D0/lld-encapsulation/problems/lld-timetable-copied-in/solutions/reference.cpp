#include <bits/stdc++.h>
using namespace std;

struct Period {
    string subject;
    int start, end;
};

class Timetable {
    vector<Period> own;

public:
    explicit Timetable(const vector<shared_ptr<Period>>& periods) {
        for (const auto& p : periods) own.push_back(*p);
        sort(own.begin(), own.end(), [](const Period& a, const Period& b) { return a.start < b.start; });
        for (size_t i = 0; i < own.size(); i++) {
            if (own[i].start >= own[i].end || (i > 0 && own[i].start < own[i - 1].end)) {
                throw invalid_argument("bad periods");
            }
        }
    }
    string at(int minute) const {
        for (const Period& p : own) if (p.start <= minute && minute < p.end) return p.subject;
        return "free";
    }
    int busy() const {
        int sum = 0;
        for (const Period& p : own) sum += p.end - p.start;
        return sum;
    }
    vector<shared_ptr<Period>> periods() const {
        vector<shared_ptr<Period>> copy;
        for (const Period& p : own) copy.push_back(make_shared<Period>(p));
        return copy;
    }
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
