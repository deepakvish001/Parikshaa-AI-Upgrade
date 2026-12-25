#include <bits/stdc++.h>
using namespace std;

// primes holds k primes. Return the n-th lucky number.
long long nthJersey(int n, int k, const vector<int>& primes) {
    vector<long long> lucky(1, 1);
    vector<int> at(k, 0);
    vector<long long> product(primes.begin(), primes.end());
    while ((int)lucky.size() < n) {
        long long best = *min_element(product.begin(), product.end());
        lucky.push_back(best);  // viz: take
        for (int j = 0; j < k; j++) {
            if (product[j] == best) product[j] = (long long)primes[j] * lucky[++at[j]];
        }
    }
    return lucky.back();
}

int main() {
    int n, k;
    cin >> n >> k;
    vector<int> primes(k);
    for (int& p : primes) cin >> p;
    cout << nthJersey(n, k, primes) << '\n';
    return 0;
}
