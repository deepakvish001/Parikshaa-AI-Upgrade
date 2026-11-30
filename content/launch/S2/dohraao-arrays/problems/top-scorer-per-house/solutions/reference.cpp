#include <bits/stdc++.h>
using namespace std;

struct Student {
    string name;
    int house;
    int points;
};

// best[k] = index of the top student of house k so far, or -1 while house k has nobody.
// Strict > keeps the first student on a tie.
vector<int> topPerHouse(const vector<Student>& cls, int h) {
    vector<int> best(h + 1, -1);
    for (int i = 0; i < (int)cls.size(); i++) {
        int house = cls[i].house;
        int pts = cls[i].points;
        if (best[house] == -1 || pts > cls[best[house]].points) {  // viz: check
            best[house] = i;
        }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, h;
    cin >> n >> h;
    vector<Student> cls(n);
    for (int i = 0; i < n; i++) cin >> cls[i].name >> cls[i].house >> cls[i].points;
    vector<int> best = topPerHouse(cls, h);
    string out;
    for (int k = 1; k <= h; k++) {
        int b = best[k];
        string line;
        if (b == -1) {
            line = "NONE";
        } else {
            line = cls[b].name + " " + to_string(cls[b].points);
        }
        out += line + '\n';  // viz: print
    }
    cout << out;
    return 0;
}
