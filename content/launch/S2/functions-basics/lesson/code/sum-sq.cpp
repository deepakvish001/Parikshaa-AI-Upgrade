#include <bits/stdc++.h>
using namespace std;

int sq(int x) {
    return x * x;
}

int sumSq(int a, int b) {
    int first = sq(a);
    int second = sq(b);
    return first + second;
}

int main() {
    cout << sumSq(3, 4) << '\n';
    cout << sumSq(1, 2) << '\n';
    return 0;
}
