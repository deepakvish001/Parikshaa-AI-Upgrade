#include <exception>
#include <iostream>
#include <stdexcept>
#include <string>
#include <vector>
using namespace std;

class LimitError : public runtime_error {
    static int who;
    static int over;

public:
    LimitError(int member, int extra)
        : runtime_error("member " + to_string(member) + " is over by " + to_string(extra)) { who = member; over = extra; }
    int member() const { return who; }
    int extra() const { return over; }
};

int LimitError::who = 0;
int LimitError::over = 0;

class NoMember : public exception {
    int number;
    string text;

public:
    explicit NoMember(int id) : number(id), text("no member " + to_string(id)) {}
    int id() const { return number; }
    const char* what() const noexcept override { return text.c_str(); }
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
