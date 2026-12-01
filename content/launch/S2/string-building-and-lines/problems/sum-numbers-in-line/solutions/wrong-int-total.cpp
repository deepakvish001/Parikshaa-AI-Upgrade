#include <bits/stdc++.h>
using namespace std;

bool isNumber(const string& w) {
    for (char ch : w) {
        if (ch < '0' || ch > '9') return false;
    }
    return true;
}

// Wrong: reads each number with stoll but keeps the total in an int. Once the total passes
// 2147483647 the result is cut down to 32 bits and the printed sum is wrong.
int lineTotal(const string& line) {
    stringstream ss(line);
    string w;
    int total = 0;
    while (ss >> w) {
        if (isNumber(w)) total += stoll(w);
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string line;
    getline(cin, line);
    for (int k = 0; k < t; k++) {
        getline(cin, line);
        cout << lineTotal(line) << '\n';
    }
    return 0;
}
