#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, p;
    cin >> n >> p;
    int free_books = n / 4;  // viz: a
    int paid = n - free_books;  // viz: b
    int bill = paid * p;  // viz: c
    cout << bill << '\n';  // viz: d
    return 0;
}
