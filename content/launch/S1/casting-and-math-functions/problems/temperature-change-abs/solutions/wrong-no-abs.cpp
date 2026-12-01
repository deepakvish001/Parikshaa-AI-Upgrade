#include <iostream>
#include <algorithm>
using namespace std;

int main() {
    int m, e;
    cin >> m >> e;
    int change = e - m;       // forgets abs: when the evening is colder, the change comes out negative
    cout << change << " " << min(m, e) << "\n";
    return 0;
}
