#include <bits/stdc++.h>
using namespace std;

// Wrong: thinks only the extra length must go, so it prints |len(a) - len(b)|. Two words of the
// same length (xyz and abc) can still need every letter deleted.
int lettersToDelete(const string& a, const string& b) {
    int d = (int)a.size() - (int)b.size();
    return d < 0 ? -d : d;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        string a, b;
        cin >> a >> b;
        cout << lettersToDelete(a, b) << '\n';
    }
    return 0;
}
