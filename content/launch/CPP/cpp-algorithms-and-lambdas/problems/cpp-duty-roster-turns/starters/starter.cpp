#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

// Write the two functions.
int turnForward(vector<int>& duty, long long k) {
    return 0;
}
int turnBack(vector<int>& duty, long long k) {
    return 0;
}

int main() {
    int n, q;
    cin >> n >> q;
    vector<int> duty(n);
    for (int& d : duty) cin >> d;
    while (q--) {
        char way;
        long long k;
        cin >> way >> k;
        int pos = way == 'F' ? turnForward(duty, k) : turnBack(duty, k);
        cout << duty[0] << ' ' << pos << '\n';
    }
    for (int i = 0; i < n; i++) cout << (i ? " " : "") << duty[i];
    cout << '\n';
}
