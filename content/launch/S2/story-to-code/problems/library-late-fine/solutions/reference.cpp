#include <bits/stdc++.h>
using namespace std;

long long fineOf(long long d, long long p) {
    // Each late day pays the rate of its own slab: days 1-7 pay 2, days 8-30 pay 5, later days pay 10.
    long long raw;
    if (d <= 7) raw = 2 * d;
    else if (d <= 30) raw = 2 * 7 + 5 * (d - 7);
    else raw = 2 * 7 + 5 * 23 + 10 * (d - 30);
    // The fine is never more than the price of the book.
    long long fine = raw <= p ? raw : p;  // viz: cap
    return fine;
}

vector<long long> lateFines(const vector<long long>& days, const vector<long long>& price) {
    int q = days.size();
    vector<long long> fines(q);
    for (int i = 0; i < q; i++) fines[i] = fineOf(days[i], price[i]);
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
