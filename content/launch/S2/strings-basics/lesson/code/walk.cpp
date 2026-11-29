#include <bits/stdc++.h>
using namespace std;

int main() {
    string w;
    cin >> w;
    for (int i = 0; i < (int)w.size(); i++)
        cout << i << ' ' << w[i] << '\n';
    string rev = "";
    for (int i = (int)w.size() - 1; i >= 0; i--) rev += w[i];
    cout << "reversed: " << rev << '\n';
    return 0;
}
