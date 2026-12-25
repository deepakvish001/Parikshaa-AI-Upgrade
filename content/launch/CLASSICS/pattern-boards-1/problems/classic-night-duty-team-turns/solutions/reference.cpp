#include <bits/stdc++.h>
using namespace std;

class DutyList {
    string names;
    int k;
    vector<int> idx;
    bool done = false;

public:
    DutyList(const string& names_, int k_) {
        names = names_;
        k = k_;
        for (int i = 0; i < k; i++) idx.push_back(i);
    }

    bool hasNext() {
        return !done;
    }

    string next() {
        if (done) return "-";
        int n = names.size();
        string team;
        for (int i : idx) team += names[i];  // viz: team
        int i = k - 1;
        while (i >= 0 && idx[i] == n - k + i) i--;
        if (i < 0) {
            done = true;
        } else {
            idx[i]++;  // viz: move
            for (int j = i + 1; j < k; j++) idx[j] = idx[j - 1] + 1;
        }
        return team;
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string names, calls;
    int k;
    cin >> names >> k >> calls;
    DutyList duty(names, k);
    for (char call : calls) {
        if (call == 'H') cout << (duty.hasNext() ? "yes" : "no") << '\n';
        else cout << duty.next() << '\n';
    }
    return 0;
}
