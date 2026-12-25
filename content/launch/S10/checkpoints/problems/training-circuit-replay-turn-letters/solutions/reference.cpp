#include <bits/stdc++.h>
using namespace std;

// Return "F k", "B k" or "NO".
string matchCircuit(const string& plan, const string& flown) {
    int n = plan.size();
    vector<int> fail(n, 0);
    for (int i = 1, k = 0; i < n; i++) {
        while (k && flown[i] != flown[k]) k = fail[k - 1];
        if (flown[i] == flown[k]) k++;
        fail[i] = k;  // viz: border
    }
    auto starts = [&](const string& text) {
        vector<int> found;
        int have = 0;
        for (int i = 0; i < (int)text.size(); i++) {
            while (have && text[i] != flown[have]) have = fail[have - 1];
            if (text[i] == flown[have]) have++;
            if (have == n) {
                if (i - n + 1 < n) found.push_back(i - n + 1);
                have = fail[have - 1];
            }
        }
        return found;
    };
    vector<int> forward = starts(plan + plan);  // viz: ahead
    if (!forward.empty()) return "F " + to_string(forward.front());
    string mirror(plan.rbegin(), plan.rend());
    for (char& c : mirror) c = c == 'L' ? 'R' : c == 'R' ? 'L' : 'S';
    vector<int> backward = starts(mirror + mirror);  // viz: astern
    if (!backward.empty()) return "B " + to_string(n - 1 - backward.back());
    return "NO";
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string plan, flown;
    cin >> plan >> flown;
    cout << matchCircuit(plan, flown) << '\n';
    return 0;
}
