#include <bits/stdc++.h>
using namespace std;

long long countReadings(int top, const string& s) {
    long long three = 0, two = 0, one = 1;
    for (int i = 0; i < (int)s.size(); i++) {
        long long now = 0, before[3] = {one, two, three};
        int value = 0, place = 1;
        for (int size = 1; size <= 3 && size <= i + 1; size++) {
            int start = i + 1 - size;
            value += (s[start] - '0') * place;
            place *= 10;
            if (s[start] != '0' && value <= top) now += before[size - 1];
        }
        three = two; two = one; one = now % 1000000007;  // viz: digit
    }
    return one;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int top;
    string s;
    cin >> top >> s;
    cout << countReadings(top, s) << '\n';
    return 0;
}
