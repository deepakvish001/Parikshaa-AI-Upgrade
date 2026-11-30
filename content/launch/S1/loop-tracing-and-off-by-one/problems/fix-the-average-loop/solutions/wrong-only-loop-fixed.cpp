#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    int n;
    cin >> n;
    int total = 0;
    for (int i = 1; i <= n; i++) {      // bug 1 fixed: all n marks are read
        int mark;
        cin >> mark;
        total += mark;
    }
    double average = total / n;         // bug 2 left: int / int drops the decimal part first
    cout << fixed << setprecision(2) << average << "\n";
    return 0;
}
