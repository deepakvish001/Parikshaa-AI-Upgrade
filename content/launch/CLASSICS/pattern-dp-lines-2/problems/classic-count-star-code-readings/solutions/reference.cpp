#include <bits/stdc++.h>
using namespace std;

long long singles(char ch) {
    if (ch == '*') return 9;
    return ch == '0' ? 0 : 1;
}

long long doubles(char first, char second) {
    if (first == '*') {
        if (second == '*') return 15;
        return second <= '6' ? 2 : 1;
    }
    if (first == '1') return second == '*' ? 9 : 1;
    if (first == '2') {
        if (second == '*') return 6;
        return second <= '6' ? 1 : 0;
    }
    return 0;
}

int countReadings(const string& note) {
    long long before = 0, last = 1;
    char previous = '0';
    for (char ch : note) {
        long long ways = (singles(ch) * last + doubles(previous, ch) * before) % 1000000007;
        before = last, last = ways, previous = ch;  // viz: char
    }
    return (int)last;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string note;
    cin >> note;
    cout << countReadings(note) << '\n';
    return 0;
}
