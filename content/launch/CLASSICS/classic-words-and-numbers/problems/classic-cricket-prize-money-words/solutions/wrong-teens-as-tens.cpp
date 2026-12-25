#include <bits/stdc++.h>
using namespace std;

const char* ONES[] = {"", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven",
                      "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"};
const char* TENS[] = {"", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"};

// Return the English words for 0 <= x <= 999999999999.
string numberInWords(long long x) {
    if (x == 0) return "Zero";
    const long long values[] = {1000000000LL, 1000000LL, 1000LL, 1LL};
    const char* names[] = {"Billion", "Million", "Thousand", ""};
    string words;
    auto add = [&](const char* w) {
        if (!words.empty()) words += ' ';
        words += w;
    };
    for (int k = 0; k < 4; k++) {
        int group = (int)(x / values[k] % 1000);  // viz: group
        if (group == 0) continue;
        if (group >= 100) {
            add(ONES[group / 100]);
            add("Hundred");
        }
        int rest = group % 100;
        if (rest >= 10) {
            add(rest < 20 ? "Ten" : TENS[rest / 10]);
            rest %= 10;
        }
        if (rest) add(ONES[rest]);
        if (k < 3) add(names[k]);
    }
    return words;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    while (q--) {
        long long x;
        cin >> x;
        cout << numberInWords(x) << '\n';
    }
    return 0;
}
