#include <bits/stdc++.h>
using namespace std;

int main() {
    string city; cin >> city;   // the city name is already read
    int temp; cin >> temp;   // the temperature is already read
    int hum; cin >> hum;   // the humidity is already read  // viz: read

    cout << "== " << city << " ==" << "\n";  // viz: name
    cout << "Temp: " << temp << " C" << "\n";  // viz: temp
    cout << "Humidity: " << hum << "%" << "\n";  // viz: hum
    return 0;
}
