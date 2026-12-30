#include <bits/stdc++.h>
using namespace std;

class Router {
    public:
        Router(int n, int quiet) {
            // TODO: what do you remember about shops and replicas?
        }

        void wrote(const string& shop, int number) {
        }

        void report(int now, int replica, int number) {
        }

        int read(int now, const string& shop) {
            return 0;
        }
};

// ---- The program around your class. ----
int main() {
    int q, n, quiet;
    cin >> q >> n >> quiet;
    Router router(n, quiet);
    int writes = 0;
    for (int i = 1; i < q; i++) {
        string kind, shop;
        int now;
        cin >> kind >> now;
        if (kind == "write") {
            cin >> shop;
            router.wrote(shop, ++writes);
        } else if (kind == "report") {
            int replica, number;
            cin >> replica >> number;
            router.report(now, replica, number);
        } else {
            cin >> shop;
            int server = router.read(now, shop);
            cout << shop << (server != 0 ? " replica " + to_string(server) : " primary") << "\n";
        }
    }
}
