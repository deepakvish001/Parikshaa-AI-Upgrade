#include <iostream>
#include <memory>
#include <vector>
using namespace std;

struct Person {
    virtual ~Person() = default;
};
struct OnCall {
    int calls = 0;
    virtual ~OnCall() = default;
};
struct Nurse : Person {
    int nights = 0;
};
struct Doctor : Person {
    int patients = 0;
};
struct Surgeon : Doctor {
    int operations = 0;
};
struct Visitor : Person {};
struct NurseOnCall : Nurse, OnCall {};
struct DoctorOnCall : Doctor, OnCall {};
struct SurgeonOnCall : Surgeon, OnCall {};

long long payFor(const Person& p) {
    long long pay = 0;
    if (auto n = dynamic_cast<const Nurse*>(&p)) pay += 700LL * n->nights;
    if (auto d = dynamic_cast<const Doctor*>(&p)) pay += 300LL * d->patients;
    if (auto s = dynamic_cast<const Surgeon*>(&p)) pay += 9000LL * s->operations;
    if (dynamic_cast<const Nurse*>(&p))
        if (auto c = dynamic_cast<const OnCall*>(&p)) pay += 400LL * c->calls;
    return pay;
}

unique_ptr<Person> readPerson() {
    char kind;
    cin >> kind;
    int a = 0, b = 0, calls = -1;
    if (kind == 'V') return make_unique<Visitor>();
    cin >> a;
    if (kind == 'S') cin >> b;
    cin >> calls;
    if (kind == 'N') {
        if (calls < 0) {
            auto x = make_unique<Nurse>();
            x->nights = a;
            return x;
        }
        auto x = make_unique<NurseOnCall>();
        x->nights = a;
        x->calls = calls;
        return x;
    }
    if (kind == 'D') {
        if (calls < 0) {
            auto x = make_unique<Doctor>();
            x->patients = a;
            return x;
        }
        auto x = make_unique<DoctorOnCall>();
        x->patients = a;
        x->calls = calls;
        return x;
    }
    if (calls < 0) {
        auto x = make_unique<Surgeon>();
        x->patients = a;
        x->operations = b;
        return x;
    }
    auto x = make_unique<SurgeonOnCall>();
    x->patients = a;
    x->operations = b;
    x->calls = calls;
    return x;
}

int main() {
    int n;
    cin >> n;
    vector<unique_ptr<Person>> people;
    for (int i = 0; i < n; i++) people.push_back(readPerson());
    long long total = 0;
    for (auto& p : people) {
        long long pay = payFor(*p);
        total += pay;
        cout << pay << '\n';
    }
    cout << total << '\n';
    return 0;
}
