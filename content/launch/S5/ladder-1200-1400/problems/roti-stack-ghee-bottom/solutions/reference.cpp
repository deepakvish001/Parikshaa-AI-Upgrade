#include <bits/stdc++.h>
using namespace std;

// val[i]: ghee the roti at height i got when it was put down (0 is the bottom).
// add[i]: ghee still owed to every roti at heights 0..i (a lazy note, passed down on serve).
struct RotiPlate {
    vector<long long> val, add;

    void push(long long x, int c) {
        // c rotis with x grams each go on top.
        for (int j = 0; j < c; j++) {
            val.push_back(x);
            add.push_back(0);
        }
    }

    void pour(long long k, long long v) {
        // The bottom min(k, size) rotis get v more: one note at the highest of them.
        long long idx = min<long long>(k, add.size()) - 1;
        if (idx >= 0) {
            add[idx] += v;  // viz: pour
        }
    }

    long long serve() {
        if (val.empty()) return -1;
        size_t t = add.size() - 1;
        long long ans = val[t] + add[t];  // viz: serve
        if (t > 0) add[t - 1] += add[t];  // the note also covers every roti below
        add.pop_back();
        val.pop_back();
        return ans;
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    RotiPlate plate;
    string out;
    for (int i = 0; i < q; i++) {
        int op;
        cin >> op;
        if (op == 1) {
            long long x;
            int c;
            cin >> x >> c;
            plate.push(x, c);
        } else if (op == 2) {
            out += to_string(plate.serve());
            out += '\n';
        } else {
            long long k, v;
            cin >> k >> v;
            plate.pour(k, v);
        }
    }
    cout << out;
    return 0;
}
