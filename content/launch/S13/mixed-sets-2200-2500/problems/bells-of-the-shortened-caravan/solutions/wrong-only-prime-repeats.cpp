#include <bits/stdc++.h>
using namespace std;

vector<int> commonPrefix(const string& s) {
    int n = s.size(), left = 0, right = 0;
    vector<int> z(n, 0);
    z[0] = n;
    for (int i = 1; i < n; i++) {
        int k = i < right ? min(right - i, z[i - left]) : 0;
        while (i + k < n && s[k] == s[i + k]) k++;
        z[i] = k;
        if (i + k > right) {
            left = i;
            right = i + k;
        }
    }
    return z;
}

long long countCuts(const string& s) {
    int n = s.size();
    vector<int> front = commonPrefix(s), back = commonPrefix(string(s.rbegin(), s.rend()));
    vector<int> sign(n + 1, 0);
    sign[1] = 1;
    for (int d = 1; 2 * d <= n; d++)
        if (sign[d] != 0)
            for (int x = 2 * d; x <= n; x += d) sign[x] -= sign[d];
    long long total = 0;
    for (int k = 1; 2 * k < n; k++) {
        long long found = 0;
        int a = k + front[k], b = k + back[k], head = front[n - k], tail = back[n - k];
        for (int m = 2; m <= min(n - 1, a + b) / k; m++) {
            int size = m * k, cuts = 0;
            if (head >= k) cuts += max(0, min(size - k, a) - max(k, size - b) + 1);
            cuts += max(0, min(k - 1, head) - max(0, size - b) + 1);
            cuts += max(0, min(k - 1, tail) - max(0, size - a) + 1);
            {
                bool prime = true;
                for (int q = 2; q * q <= m; q++) prime = prime && m % q != 0;
                if (prime) found += cuts;
            }
        }
        total += found;  // viz: length
    }
    return total;
}

int main() {
    string s;
    cin >> s;
    cout << countCuts(s) << '\n';
    return 0;
}
