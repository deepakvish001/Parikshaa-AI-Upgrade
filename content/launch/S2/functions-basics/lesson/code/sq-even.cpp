#include <bits/stdc++.h>
using namespace std;

// Takes one int, gives back its square.
int sq(int x) {
    return x * x;
}

// Takes one int, gives back true if it is even.
bool isEven(int n) {
    return n % 2 == 0;
}

int main() {
    cout << sq(7) << '\n';
    cout << sq(-3) << '\n';
    cout << (isEven(10) ? "even" : "odd") << '\n';
    cout << (isEven(-7) ? "even" : "odd") << '\n';
    return 0;
}
