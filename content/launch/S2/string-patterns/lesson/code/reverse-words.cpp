#include <bits/stdc++.h>
using namespace std;

int main() {
    vector<string> w;
    string x;
    while (cin >> x) w.push_back(x);
    for (int i = (int)w.size() - 1; i >= 0; i--) {
        cout << w[i];
        if (i > 0) cout << ' ';          // a space between words, none at the end
    }
    cout << '\n';
    return 0;
}
