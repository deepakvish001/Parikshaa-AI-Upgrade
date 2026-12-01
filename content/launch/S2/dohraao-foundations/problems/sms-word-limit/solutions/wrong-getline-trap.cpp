#include <bits/stdc++.h>
using namespace std;

// Wrong: reads t with cin and then calls getline at once. The first getline returns the empty rest of the first line,
// so the first answer is 0 and every later answer belongs to the message before it.
int main() {
    int t;
    cin >> t;
    while (t--) {
        string line;
        getline(cin, line);
        stringstream ss(line);
        string w;
        int parts = 0, length = 0;
        while (ss >> w) {
            int len = w.size();
            if (parts == 0) {
                parts = 1;
                length = len;
            } else if (length + 1 + len <= 160) {
                length += 1 + len;
            } else {
                parts++;
                length = len;
            }
        }
        cout << parts << '\n';
    }
    return 0;
}
