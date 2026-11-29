#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    int n;
    cin >> n;
    int total = 0;
    for (int i = 1; i <= n; i++) {
        int m;
        cin >> m;
        total += m;
    }
    double avg = total / n;                          // int / int: the fraction is lost before it becomes a double
    cout << fixed << setprecision(2) << avg << "\n";
    return 0;
}
