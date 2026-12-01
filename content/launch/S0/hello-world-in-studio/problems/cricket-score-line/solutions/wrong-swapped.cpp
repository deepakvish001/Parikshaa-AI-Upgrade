#include <iostream>
#include <string>
using namespace std;

int main() {
    string team;
    int runs, wickets;
    cin >> team >> runs >> wickets;
    cout << team << " " << wickets << "/" << runs << "\n";   // wickets and runs are in the wrong order
    return 0;
}
