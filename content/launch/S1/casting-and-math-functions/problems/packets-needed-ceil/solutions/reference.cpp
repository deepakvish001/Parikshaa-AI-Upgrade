#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;                      // viz: read
    int padded = n + k - 1;             // viz: pad
    int boxes = padded / k;             // viz: divide
    cout << boxes << "\n";             // viz: print
    return 0;
}
