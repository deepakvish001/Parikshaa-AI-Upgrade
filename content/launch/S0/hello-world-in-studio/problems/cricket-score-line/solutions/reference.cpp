#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string team;
    int runs, wickets;
    cin >> team >> runs >> wickets;                                          // viz: read
    string line = team + " " + to_string(runs) + "/" + to_string(wickets);  // viz: build
    cout << line << "\n";                                                    // viz: print
    return 0;
}
