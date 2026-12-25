#include <iostream>
using namespace std;

class Vehicle {
    int count_;

public:
    Vehicle(int seats) : count_(seats) { cout << "Vehicle " << seats << '\n'; }
    int seats() const { return count_; }
};

class Bus : public Vehicle {
public:
    Bus(int seats, int route) : Vehicle(seats) { cout << "Route " << route << '\n'; }
};

class AcBus : public Bus {
public:
    AcBus(int seats, int route, int temp) : Bus(seats - 2, route) {
        cout << "Route " << route << '\n';
        cout << "Cooling " << temp << '\n';
    }
};

int total = 0;

void book(const Vehicle& v) {
    total += v.seats();
    cout << "Total " << total << '\n';
}

int main() {
    int q;
    cin >> q;
    while (q--) {
        int kind, seats, route;
        cin >> kind >> seats >> route;
        if (kind == 1) {
            Bus b(seats, route);
            book(b);
        } else {
            int temp;
            cin >> temp;
            AcBus a(seats, route, temp);
            book(a);
        }
    }
    return 0;
}
