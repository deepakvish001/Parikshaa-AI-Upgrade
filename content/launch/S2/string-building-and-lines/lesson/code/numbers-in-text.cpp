#include <bits/stdc++.h>
using namespace std;

bool allDigits(const string& w) {
    for (char c : w)
        if (c < '0' || c > '9') return false;
    return !w.empty();
}

int main() {
    string line;
    getline(cin, line);
    stringstream ss(line);
    string w;
    long long total = 0;
    while (ss >> w)
        if (allDigits(w)) total += stoll(w);     // text to number
    string t = to_string(total);                 // number to text
    cout << "total " << t << " has " << t.size() << " digits\n";
    return 0;
}
