#include <bits/stdc++.h>
using namespace std;

int main() {
    string code;
    cin >> code;                    // a ticket code such as "AB12C7"
    int digitSum = 0, letters = 0;
    for (char c : code) {
        if (c >= '0' && c <= '9') digitSum += c - '0';
        else if (isalpha(c)) letters++;
    }
    cout << "digits add up to " << digitSum << ", letters " << letters << '\n';
    return 0;
}
