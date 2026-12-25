// Wrong: remembers the last letter tried in one variable shared by all seats, so the
// deeper calls overwrite it and a letter can be tried twice in the same seat.
#include <bits/stdc++.h>
using namespace std;
string a, cur;
vector<string> out;
bool used[16];
char last;
void build() {
    if (cur.size() == a.size()) { out.push_back(cur); return; }
    last = 0;
    for (size_t i = 0; i < a.size(); i++) {
        if (used[i] || a[i] == last) continue;
        last = a[i];
        used[i] = true;
        cur.push_back(a[i]);
        build();
        cur.pop_back();
        used[i] = false;
    }
}
int main() {
    cin >> a;
    sort(a.begin(), a.end());
    build();
    for (auto &w : out) cout << w << "\n";
    cout << out.size() << "\n";
}
