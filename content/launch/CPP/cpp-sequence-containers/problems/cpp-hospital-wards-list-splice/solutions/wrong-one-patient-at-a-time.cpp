#include <iostream>
#include <iterator>
#include <list>
#include <vector>
using namespace std;

struct Patient {
    int id;
    int visits = 0;
    explicit Patient(int i) : id(i) {}
    Patient(const Patient&) = delete;
    Patient& operator=(const Patient&) = delete;
};

list<Patient>::iterator admit(list<Patient>& ward, int id) {
    ward.emplace_back(id);
    return prev(ward.end());
}

void moveAll(list<Patient>& from, list<Patient>& to) {
    if (&from == &to) return;
    while (!from.empty()) to.splice(to.end(), from, from.begin());
}

void rushFront(list<Patient>& from, list<Patient>& to) {
    if (&from == &to || from.empty()) return;
    to.splice(to.begin(), from, from.begin());
}

void moveLast(list<Patient>& from, list<Patient>& to, int k) {
    if (&from == &to) return;
    auto first = from.end();
    for (int i = 0; i < k && first != from.begin(); i++) --first;
    to.splice(to.end(), from, first, from.end());
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int w, q;
    cin >> w >> q;
    vector<list<Patient>> wards(w + 1);
    vector<list<Patient>::iterator> record(1);
    while (q--) {
        int kind, a;
        cin >> kind >> a;
        if (kind == 1) {
            int id = record.size();
            record.push_back(admit(wards[a], id));
        } else if (kind == 2 || kind == 3 || kind == 4) {
            int b;
            cin >> b;
            if (kind == 2) {
                moveAll(wards[a], wards[b]);
            } else if (kind == 3) {
                rushFront(wards[a], wards[b]);
            } else {
                int k;
                cin >> k;
                moveLast(wards[a], wards[b], k);
            }
        } else if (kind == 5) {
            const list<Patient>& line = wards[a];
            if (line.empty()) cout << "0 -1 -1\n";
            else cout << line.size() << ' ' << line.front().id << ' ' << line.back().id << '\n';
        } else {
            cout << ++record[a]->visits << '\n';
        }
    }
    for (int i = 1; i <= w; i++) {
        long long check = 0;
        for (const Patient& p : wards[i]) check = (check * 131 + p.id) % 1000000007;
        cout << wards[i].size() << ' ' << check << '\n';
    }
    return 0;
}
