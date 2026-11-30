#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int morning, noon, evening;
    cin >> morning;                          // viz: read-morning
    cin >> noon;                             // viz: read-noon
    cin >> evening;                          // viz: read-evening
    string line = to_string(morning) + " " + to_string(noon) + " " + to_string(evening);   // viz: build
    cout << line << "\n";                    // viz: print
    return 0;
}
