#include <bits/stdc++.h>
using namespace std;

void visit(int n) {
    if (n == 0) return;
    cout << "enter " << n << '\n';
    visit(n - 1);                    // this call waits here until visit(n - 1) is done
    cout << "leave " << n << '\n';
}

int main() {
    visit(3);
    return 0;
}
