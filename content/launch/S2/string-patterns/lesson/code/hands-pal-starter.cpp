#include <bits/stdc++.h>
using namespace std;

bool isPalindrome(const string& s) {
    // TODO: two indices, i from the left and j from the right
    return false;
}

int main() {
    string w;
    int count = 0;
    while (cin >> w)
        if (isPalindrome(w)) count++;
    cout << count << '\n';
    return 0;
}
