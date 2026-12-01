#include <bits/stdc++.h>
using namespace std;

string show(const deque<int> &d) {
    string s = "[";
    for (size_t i = 0; i < d.size(); i++) {       // d[i] is O(1) in a C++ deque
        if (i) s += " ";
        s += to_string(d[i]);
    }
    return s + "]";
}

// 1) Palindrome: compare the two ends, then remove both.
bool isPalindrome(const string &w) {
    deque<char> d(w.begin(), w.end());
    while (d.size() > 1) {
        if (d.front() != d.back()) return false;
        d.pop_front();
        d.pop_back();
    }
    return true;
}

int main() {
    for (string w : {"level", "rotor", "queue", "a", "abca"})
        cout << w << ": " << (isPalindrome(w) ? "palindrome" : "not a palindrome") << "\n";

    // 2) Rotation: the front goes to the back, or the back goes to the front.
    deque<int> d;
    for (int i = 1; i <= 6; i++) d.push_back(i);
    cout << "start        " << show(d) << "\n";
    for (int k = 0; k < 2; k++) { d.push_back(d.front()); d.pop_front(); }
    cout << "left by 2    " << show(d) << "\n";
    d.push_front(d.back()); d.pop_back();
    cout << "right by 1   " << show(d) << "\n";
    cout << "middle item d[" << d.size() / 2 << "] = " << d[d.size() / 2] << "\n";

    // 3) Keep only the 3 newest readings: new ones enter at the back,
    //    and the oldest leaves from the front when there are too many.
    deque<int> recent;
    for (int r : {7, 3, 9, 4, 8, 1}) {
        recent.push_back(r);
        if (recent.size() > 3) recent.pop_front();
        int sum = 0;
        for (int v : recent) sum += v;
        cout << "reading " << r << " -> last 3 " << show(recent) << " sum " << sum << "\n";
    }
    return 0;
}
