#include <iostream>
using namespace std;

namespace north {
    int total = 0;

    int serve(int plates) {
        int bill = 40 * (plates - plates / 4);
        total += bill;
        return bill;
    }

    namespace night {
        int total = 0;

        int serve(int plates) {
            int bill = 45 * plates;
            total += bill;
            return bill;
        }
    }
}

namespace south {
    int total = 0;

    int serve(int plates) {
        int bill = plates > 0 ? 30 * plates + 15 : 0;
        total += bill;
        return bill;
    }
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
