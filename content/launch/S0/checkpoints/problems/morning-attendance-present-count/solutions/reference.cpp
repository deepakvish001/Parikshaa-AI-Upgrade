#include <bits/stdc++.h>
using namespace std;

int main() {
    int total; cin >> total;   // the class list count is already read
    int boys; cin >> boys;   // the absent boys is already read
    int girls; cin >> girls;   // the absent girls is already read  // viz: read

    int present = total - boys - girls;  // viz: count
    cout << "Present: " << present << "\n";  // viz: show
    return 0;
}
