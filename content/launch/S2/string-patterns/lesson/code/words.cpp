#include <bits/stdc++.h>
using namespace std;

int main() {
    string w, longest = "";
    int count = 0;
    while (cin >> w) {               // reads word by word, skipping any spaces
        count++;
        if (w.size() > longest.size()) longest = w;   // strict >: the first longest stays
    }
    cout << "words " << count << '\n';
    cout << "longest " << longest << '\n';
    return 0;
}
