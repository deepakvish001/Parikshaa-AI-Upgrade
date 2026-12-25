#include <iostream>
#include <stdexcept>
#include <string>
using namespace std;

string readSlip(const string& slip, long long& total) {
    try {
        size_t used = 0;
        if (slip.empty() || (slip[0] != '-' && (slip[0] < '0' || slip[0] > '9'))) return "no number";
        int value = stoi(slip, &used);
        if (used < slip.size()) return "extra " + to_string(slip.size() - used);
        total += value;
        return "ok " + to_string(value);
    } catch (const invalid_argument&) {
        return "no number";
    } catch (const out_of_range&) {
        return "too big";
    }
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
