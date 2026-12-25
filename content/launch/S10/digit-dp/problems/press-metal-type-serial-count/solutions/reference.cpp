#include <bits/stdc++.h>
using namespace std;

long long choose[45][45];
const long long MOD = 1000000007;

vector<long long> ways(int places, const vector<int>& left) {
    vector<long long> f(places + 1, 0);
    f[0] = 1;
    for (int cap : left) {
        for (int have = places; have > 0; have--) {
            long long total = f[have];
            for (int j = 1; j <= min(cap, have); j++) total = (total + f[have - j] * choose[have][j]) % MOD;
            f[have] = total;
        }
    }
    return f;
}

// n is N as a string, stock has 10 values. Return the count modulo 1000000007.
long long countSettable(const string& n, const vector<int>& stock) {
    int length = n.size();
    for (int i = 0; i <= length; i++) {
        choose[i][0] = 1;
        for (int j = 1; j <= i; j++) choose[i][j] = (choose[i - 1][j - 1] + choose[i - 1][j]) % MOD;
    }
    vector<int> left = stock;
    long long answer = 0;
    for (int first = 1; first <= 9; first++) {
        if (left[first] == 0) continue;
        left[first]--;
        vector<long long> f = ways(length - 1, left);
        for (int m = 0; m < length - 1; m++) answer = (answer + f[m]) % MOD;
        left[first]++;
    }
    bool alive = true;
    for (int i = 0; i < length; i++) {
        int here = n[i] - '0';
        for (int d = i == 0 ? 1 : 0; d < here; d++) {
            if (left[d] > 0) {
                left[d]--;
                answer += ways(length - 1 - i, left)[length - 1 - i];
                left[d]++;
            }
        }
        answer %= MOD;  // viz: place
        if (left[here] == 0) {
            alive = false;
            break;
        }
        left[here]--;
    }
    if (alive) answer++;
    return answer % MOD;
}

int main() {
    string n;
    cin >> n;
    vector<int> stock(10);
    for (int& v : stock) cin >> v;
    cout << countSettable(n, stock) << '\n';
    return 0;
}
