#include <bits/stdc++.h>
using namespace std;

const int START = 213, PERIOD = 36, TABLE = 500;
int number_[TABLE];

void build() {
    for (int n = 0; n < TABLE; n++) {
        vector<char> reach(256, 0);
        for (int m = n - 4; m <= n - 3; m++)
            for (int a = 0; 2 * a <= m; a++) reach[number_[a] ^ number_[m - a]] = 1;
        int value = 0;
        while (reach[value]) value++;
        number_[n] = value;
    }
}

int grundy(long long n) {
    return n < TABLE ? number_[n] : number_[START + (n - START) % PERIOD];
}

// how many a in 0..m have grundy(a) ^ grundy(m - a) == need
long long ways(long long m, int need) {
    long long total = 0;
    if (m < 2 * START) {
        for (int a = 0; a <= m; a++) total += (number_[a] ^ number_[m - a]) == need;
        return total;
    }
    for (int a = 0; a < START; a++) total += (number_[a] ^ grundy(m - a)) == need;
    total *= 2;
    long long room = m - 2 * START;
    for (int j = 0; j < PERIOD && j <= room; j++)
        if ((number_[START + j] ^ grundy(m - START - j)) == need) total += (room - j) / PERIOD + 1;
    return total;
}

long long winningPulls(const vector<long long>& trains) {
    build();
    int everything = 0;
    for (long long n : trains) everything ^= grundy(n);
    long long total = 0;
    for (long long n : trains) {
        int need = everything ^ grundy(n);
        for (int cut = 3; cut <= 4; cut++)
            if (n >= cut) total += ways(n - cut, need);  // viz: pull
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k;
    cin >> k;
    vector<long long> trains(k);
    for (auto& n : trains) cin >> n;
    cout << winningPulls(trains) << '\n';
    return 0;
}
