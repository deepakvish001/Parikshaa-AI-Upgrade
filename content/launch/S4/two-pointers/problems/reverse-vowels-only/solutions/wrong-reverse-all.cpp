#include <bits/stdc++.h>
using namespace std;

// Mistake: reverses the whole sign, consonants too. It is only right when the sign is a
// palindrome or when the consonants happen to land back in their own places.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string s;
    cin >> n >> s;
    int l = 0, r = n - 1;
    while (l < r) {
        swap(s[l], s[r]);
        l++;
        r--;
    }
    cout << s << "\n";
    return 0;
}
