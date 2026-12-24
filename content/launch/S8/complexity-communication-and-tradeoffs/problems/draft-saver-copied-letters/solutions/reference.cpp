#include <bits/stdc++.h>
using namespace std;

long long copiedLetters(const string& keys) {
    long long length = 0, total = 0;
    for (char key : keys) {
        if (key == '!') length = 0;
        else if (key != '<') length++;
        else if (length > 0) length--;
        total += length;  // viz: save
    }
    return total;
}

int main() {
    string keys;
    cin >> keys;
    cout << copiedLetters(keys) << '\n';
    return 0;
}
