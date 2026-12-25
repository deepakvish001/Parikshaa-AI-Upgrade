#include <bits/stdc++.h>
using namespace std;

int main() {
    int open_at; cin >> open_at;   // the opening hour is already read
    int close_at; cin >> close_at;   // the closing hour is already read  // viz: read

    cout << "Open: " << open_at << " :00 to " << close_at << ":00\n";  // viz: times
    int hours = close_at - open_at;  // viz: hours
    cout << "Hours: " << hours << "\n";  // viz: show
    return 0;
}
