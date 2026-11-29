#include <bits/stdc++.h>
using namespace std;

// Wrong: walks the houses one by one, but keeps ONE best index for all of them and never resets
// it. A house then starts from the top student of an earlier house, so it can print a student
// from another house, and an empty house after a full one never prints NONE.
struct Student {
    string name;
    int house;
    int points;
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, h;
    cin >> n >> h;
    vector<Student> cls(n);
    for (int i = 0; i < n; i++) cin >> cls[i].name >> cls[i].house >> cls[i].points;
    int best = -1;
    string out;
    for (int k = 1; k <= h; k++) {
        for (int i = 0; i < n; i++) {
            if (cls[i].house != k) continue;
            if (best == -1 || cls[i].points > cls[best].points) best = i;
        }
        if (best == -1) out += "NONE\n";
        else out += cls[best].name + " " + to_string(cls[best].points) + "\n";
    }
    cout << out;
    return 0;
}
