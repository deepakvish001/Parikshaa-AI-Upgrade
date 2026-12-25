#include <bits/stdc++.h>
using namespace std;

// parent[i] is the room that feeds room i, for i = 2..n. Room i is lights[i - 1].
string finalLights(int n, const vector<int>& parent, const string& lights, const vector<int>& pressed) {
    vector<int> flips(n + 1, 0);
    for (int x : pressed) flips[x] ^= 1;  // viz: press
    for (int room = 2; room <= n; room++) flips[room] ^= flips[parent[room]];  // viz: down
    string result = lights;
    for (int room = 1; room <= n; room++)
        if (flips[room]) result[room - 1] = result[room - 1] == '1' ? '0' : '1';
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> parent(n + 1, 0), pressed(q);
    for (int i = 2; i <= n; i++) cin >> parent[i];
    string lights;
    cin >> lights;
    for (int& x : pressed) cin >> x;
    cout << finalLights(n, parent, lights, pressed) << '\n';
    return 0;
}
