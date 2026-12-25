#include <bits/stdc++.h>
using namespace std;

vector<long long> values_;
vector<int> stock_;

// The note values, from the smallest to the largest. The machine starts empty.
void setNotes(const vector<long long>& noteValues) {
    values_ = noteValues;
    stock_.assign(noteValues.size(), 0);
}

// Add counts[i] notes of the i-th value.
void deposit(const vector<long long>& counts) {
    for (size_t i = 0; i < counts.size(); i++) {
        stock_[i] += counts[i];  // viz: put
    }
}

// Return the notes given of each value, or an empty vector if the machine refuses.
vector<long long> withdraw(long long amount) {
    int m = values_.size();
    vector<long long> paid(m, 0);
    long long rest = amount;
    for (int i = m - 1; i >= 0; i--) {
        paid[i] = std::min<long long>(stock_[i], rest / values_[i]);
        rest -= paid[i] * values_[i];
    }
    if (rest != 0) {
        return {};  // viz: refuse
    }
    for (int i = 0; i < m; i++) stock_[i] -= paid[i];
    return paid;  // viz: pay
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, q;
    cin >> m >> q;
    vector<long long> noteValues(m);
    for (auto& v : noteValues) cin >> v;
    setNotes(noteValues);
    while (q--) {
        string op;
        cin >> op;
        if (op == "in") {
            vector<long long> counts(m);
            for (auto& c : counts) cin >> c;
            deposit(counts);
        } else {
            long long amount;
            cin >> amount;
            vector<long long> paid = withdraw(amount);
            if (paid.empty()) {
                cout << -1 << '\n';
                continue;
            }
            for (int i = 0; i < m; i++) cout << paid[i] << (i + 1 < m ? ' ' : '\n');
        }
    }
    return 0;
}
