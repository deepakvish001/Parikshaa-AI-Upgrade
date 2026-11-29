#include <bits/stdc++.h>
using namespace std;

// Return the fine of one return: d days late, a book that costs p.
long long fineOf(long long d, long long p) {
    // TODO: your code here
    return 0;
}

// Return a new array: box i holds the fine of return i. Tip: call fineOf.
vector<long long> lateFines(const vector<long long>& days, const vector<long long>& price) {
    int q = days.size();
    vector<long long> fines(q);
    // TODO: your code here
    return fines;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<long long> days(q), price(q);
    for (int i = 0; i < q; i++) cin >> days[i] >> price[i];
    vector<long long> fines = lateFines(days, price);
    string out;
    for (int i = 0; i < q; i++) {
        if (i > 0) out += ' ';
        out += to_string(fines[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
