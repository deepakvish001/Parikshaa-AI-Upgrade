#include <bits/stdc++.h>
using namespace std;

vector<char> lights;
int flipped = 0, total = 0;

// A row of n lights, all off.
void setupRow(int n) {
    lights.assign(n, 0);
    flipped = total = 0;
}

// Switch light i (from 1) on.
void turnOn(int i) {
    if (lights[i - 1] == flipped) {
        lights[i - 1] = 1 - flipped;
        total++;  // viz: on
    }
}

// Switch light i (from 1) off.
void turnOff(int i) {
    if (lights[i - 1] != flipped) {
        lights[i - 1] = flipped;
        total--;  // viz: off
    }
}

// Every light changes its state.
void flip() {
    flipped = 1 - flipped;
    total = (int)lights.size() - total;  // viz: flip
}

// 1 if every light is on, else 0.
int allOn() {
    return total == (int)lights.size();
}

// 1 if some light is on, else 0.
int anyOn() {
    return total > 0;
}

// The number of lights that are on.
int howMany() {
    return total;  // viz: ask
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    setupRow(n);
    while (q--) {
        string op;
        cin >> op;
        if (op == "on" || op == "off") {
            int i;
            cin >> i;
            if (op == "on") turnOn(i);
            else turnOff(i);
        } else if (op == "flip") {
            flip();
        } else if (op == "all") {
            cout << allOn() << '\n';
        } else if (op == "any") {
            cout << anyOn() << '\n';
        } else {
            cout << howMany() << '\n';
        }
    }
    return 0;
}
