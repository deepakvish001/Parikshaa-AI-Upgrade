#include <bits/stdc++.h>
using namespace std;

string hideNumbers(string message, int k) {
    int n = message.size(), i = 0;
    auto digit = [&](int p) { return p < n && message[p] >= '0' && message[p] <= '9'; };
    while (i < n) {
        if (!digit(i)) {
            i++;
            continue;
        }
        int end = i, digits = 1;
        while (true) {
            if (digit(end + 1)) end += 1;
            else if (end + 1 < n && (message[end + 1] == '-' || message[end + 1] == '.') && digit(end + 2)) end += 2;
            else break;
            digits++;
        }
        if (end - i + 1 >= k) {
            int left = digits - 2;
            for (int p = i; p <= end && left > 0; p++)
                if (digit(p)) {
                    message[p] = '*';
                    left--;
                }
        }
        i = end + 1;  // viz: block
    }
    return message;
}

int main() {
    int k;
    string message;
    cin >> k >> message;
    cout << hideNumbers(message, k) << '\n';
    return 0;
}
