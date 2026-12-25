#include <iostream>
#include <stdexcept>
#include <string>
using namespace std;

string readSlip(const string& slip, long long& total) {
    // TODO: your code here
    return "";
}

int main() {
    int n;
    cin >> n;
    string slip;
    getline(cin, slip);
    long long total = 0;
    for (int i = 0; i < n; i++) {
        if (!getline(cin, slip)) slip = "";
        cout << readSlip(slip, total) << '\n';
    }
    cout << "total " << total << '\n';
}
