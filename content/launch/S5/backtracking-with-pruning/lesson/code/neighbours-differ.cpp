#include <bits/stdc++.h>
using namespace std;

const string COLORS = "RGB";
int n = 3;
string cur;
int callsEarly = 0, callsLate = 0, goodLate = 0;
vector<string> found;

// Check the rule at every step: a new letter must differ from the one before it.
void early() {
    callsEarly++;
    if ((int)cur.size() == n) {
        found.push_back(cur);
        return;
    }
    for (char c : COLORS) {
        if (!cur.empty() && cur.back() == c) continue;  // breaks the rule: never go there
        cur.push_back(c);   // choose
        early();            // explore
        cur.pop_back();     // unchoose
    }
}

// Build every string first, check the rule only at the end.
void late() {
    callsLate++;
    if ((int)cur.size() == n) {
        bool ok = true;
        for (int i = 1; i < n; i++)
            if (cur[i] == cur[i - 1]) ok = false;
        if (ok) goodLate++;
        return;
    }
    for (char c : COLORS) {
        cur.push_back(c);
        late();
        cur.pop_back();
    }
}

int main() {
    early();
    for (int i = 0; i < (int)found.size(); i++)
        cout << found[i] << (i + 1 < (int)found.size() ? " " : "\n");
    cout << "rule at every step: " << found.size() << " strings, " << callsEarly << " calls\n";
    late();
    cout << "rule only at the end: " << goodLate << " strings, " << callsLate << " calls\n";
    return 0;
}
