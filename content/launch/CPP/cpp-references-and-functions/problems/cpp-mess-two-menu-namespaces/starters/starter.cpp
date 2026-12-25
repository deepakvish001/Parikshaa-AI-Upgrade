#include <iostream>
using namespace std;

// Write the namespaces north (with night inside it) and south here, each serve with its total.
namespace north {
    int total = 0;
    int serve(int plates) { return 0; }
    namespace night {
        int serve(int plates) { return 0; }
    }
}
namespace south {
    int total = 0;
    int serve(int plates) { return 0; }
}

int main() {
    int q;
    cin >> q;
    while (q--) {
        char where;
        int plates;
        cin >> where >> plates;
        if (where == 'N') cout << north::serve(plates) << '\n';
        else if (where == 'S') cout << south::serve(plates) << '\n';
        else cout << north::night::serve(plates) << '\n';
    }
    cout << north::total << ' ' << south::total << '\n';
    return 0;
}
