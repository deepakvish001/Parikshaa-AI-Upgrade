#include <bits/stdc++.h>
using namespace std;

// One number for each group: 1 for A, 2 for B, 4 for +.
vector<int> codes(const string& text) {
    vector<int> out;
    int value = 0;
    for (char ch : text) {
        if (ch == 'A') value |= 1;
        else if (ch == 'B') value |= 2;
        else if (ch == '+' || ch == '-') {
            out.push_back(value | (ch == '+' ? 4 : 0));
            value = 0;
        }
    }
    return out;
}

// Return {patients served, position of the first bag left or 0}.
pair<int, int> serveLine(const string& bags, const string& patients) {
    vector<int> stock[8];
    vector<int> have = codes(bags);
    for (int i = 0; i < (int)have.size(); i++) stock[have[i]].push_back(i + 1);  // viz: add
    int head[8] = {0};
    int served = 0;
    for (int need : codes(patients)) {
        int best = 1000000000, pick = -1;
        for (int g = 0; g < 8; g++)
            if ((g & ~need) == 0 && (g & 4) == (need & 4) && head[g] < (int)stock[g].size() && stock[g][head[g]] < best) {
                best = stock[g][head[g]];
                pick = g;
            }
        if (pick >= 0) {
            head[pick]++;
            served++;  // viz: give
        }
    }
    int first = 0;
    for (int g = 0; g < 8; g++)
        if (head[g] < (int)stock[g].size() && (first == 0 || stock[g][head[g]] < first)) first = stock[g][head[g]];
    return {served, first};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string bags, patients;
    cin >> bags >> patients;
    auto [served, first] = serveLine(bags, patients);
    cout << served << ' ' << first << '\n';
    return 0;
}
