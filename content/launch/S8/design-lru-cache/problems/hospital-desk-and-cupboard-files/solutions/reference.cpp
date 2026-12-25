#include <bits/stdc++.h>
using namespace std;

class FileDesk {
    int d, c;
    list<int> desk, cupboard;  // newest at the front
    unordered_map<int, pair<int, list<int>::iterator>> where;

public:
    FileDesk(int d, int c) : d(d), c(c) {}
    int openFile(int patient) {
        int place = 0;
        auto it = where.find(patient);
        if (it != where.end()) {
            place = it->second.first;
            (place == 1 ? desk : cupboard).erase(it->second.second);
        }
        desk.push_front(patient);
        where[patient] = {1, desk.begin()};  // viz: put
        if ((int)desk.size() > d) {
            int old = desk.back();
            desk.pop_back();
            cupboard.push_front(old);
            where[old] = {2, cupboard.begin()};  // viz: down
            if ((int)cupboard.size() > c) {
                where.erase(cupboard.back());
                cupboard.pop_back();
            }
        }
        return place;
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int d, c, q;
    cin >> d >> c >> q;
    FileDesk files(d, c);
    for (int i = 0; i < q; i++) {
        int patient;
        cin >> patient;
        cout << files.openFile(patient) << (i + 1 < q ? ' ' : '\n');
    }
    return 0;
}
