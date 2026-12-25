#include <bits/stdc++.h>
using namespace std;

long long flipSecond(long long x, const vector<long long>& periods) {
    const long long LIMIT = 1000000000LL * 1000000LL / 10;
    vector<pair<long long, long long>> terms;
    for (long long p : periods) {
        vector<pair<long long, long long>> extra = {{p, 1}};
        for (auto [value, w] : terms) {
            long long q = p / __gcd(value, p);
            if (value <= LIMIT / q) extra.push_back({value * q, -2 * w});
        }
        terms.insert(terms.end(), extra.begin(), extra.end());  // viz: bell
        sort(terms.begin(), terms.end());
        int size = 0;
        for (auto& term : terms) {
            if (size > 0 && terms[size - 1].first == term.first) terms[size - 1].second += term.second;
            else terms[size++] = term;
        }
        terms.resize(size);
    }
    auto changes = [&](long long t) {
        unsigned long long sum = 0;  // wraps in between, the true total fits
        for (auto [value, w] : terms) sum += (unsigned long long)w * (unsigned long long)(t / value);
        return (long long)sum;
    };
    if (changes(LIMIT) < x) return -1;
    long long low = 0, high = LIMIT;
    while (high - low > 1) {
        long long mid = low + (high - low) / 2;
        if (changes(mid) >= x) high = mid;
        else low = mid;
    }
    return high;
}

int main() {
    int k;
    long long x;
    cin >> k >> x;
    vector<long long> periods(k);
    for (auto& p : periods) cin >> p;
    cout << flipSecond(x, periods) << '\n';
    return 0;
}
