#include <exception>
#include <iostream>
#include <stdexcept>
#include <string>
#include <vector>
using namespace std;

// Write the classes LimitError and NoMember here.
class LimitError : public std::runtime_error {
public:
    LimitError(int member, int extra) : std::runtime_error("") {}
    int member() const { return 0; }
    int extra() const { return 0; }
};
class NoMember : public std::exception {
public:
    NoMember(int id) {}
    int id() const { return 0; }
};

int main() {
    int n, limit, q;
    cin >> n >> limit >> q;
    vector<long long> held(n + 1, 0);
    vector<LimitError> complaints;
    auto borrow = [&](int m, int k) {
        if (m < 1 || m > n) throw NoMember(m);
        if (held[m] + k > limit) {
            LimitError error(m, static_cast<int>(held[m] + k - limit));
            complaints.push_back(error);
            throw error;
        }
        held[m] += k;
        cout << "lent " << held[m] << '\n';
    };
    while (q--) {
        int kind, m, k;
        cin >> kind >> m >> k;
        if (kind == 1) {
            try {
                borrow(m, k);
            } catch (const LimitError& e) {
                cout << e.what() << " | extra " << e.extra() << '\n';
            } catch (const NoMember& e) {
                cout << e.what() << " | id " << e.id() << '\n';
            }
        } else {
            try {
                borrow(m, k);
            } catch (const runtime_error& e) {
                cout << "runtime: " << e.what() << '\n';
            } catch (const exception& e) {
                cout << "other: " << e.what() << '\n';
            }
        }
    }
    if (complaints.empty()) {
        cout << "worst: none\n";
        return 0;
    }
    size_t best = 0;
    for (size_t i = 1; i < complaints.size(); i++)
        if (complaints[i].extra() > complaints[best].extra()) best = i;
    cout << "worst: " << complaints[best].what() << " | member " << complaints[best].member() << '\n';
}
