#include <bits/stdc++.h>
using namespace std;

vector<int> neededCommands(const vector<long long>& c) {
    long long vec[60] = {0};
    unsigned long long made[60] = {0}, replaceable = 0;
    vector<int> owner;
    for (size_t i = 0; i < c.size(); i++) {
        long long v = c[i];
        unsigned long long used = 0;
        int top = -1;
        for (int b = 59; b >= 0; b--) {
            if (!(v >> b & 1)) continue;
            if (!vec[b]) {
                top = b;
                break;
            }
            v ^= vec[b];
            used ^= made[b];
        }
        if (top >= 0) {
            vec[top] = v;
            made[top] = used | (1ULL << owner.size());
            owner.push_back(i + 1);  // viz: keep
        } else {
            replaceable |= used;  // viz: drop
        }
    }
    vector<int> found;
    for (size_t k = 0; k < owner.size(); k++) {
        if (!(replaceable >> k & 1)) found.push_back(owner[k]);
    }
    return found;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> c(n);
    for (auto& x : c) cin >> x;
    vector<int> found = neededCommands(c);
    cout << found.size() << '\n';
    for (size_t i = 0; i < found.size(); i++) cout << found[i] << (i + 1 < found.size() ? ' ' : '\n');
    return 0;
}
