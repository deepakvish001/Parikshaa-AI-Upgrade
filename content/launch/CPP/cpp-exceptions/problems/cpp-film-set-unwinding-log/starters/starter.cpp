#include <iostream>
#include <stdexcept>
#include <string>
using namespace std;

// Write class Gear: Gear(const string& name, bool broken).
class Gear {
public:
    Gear(const string& name, bool broken) {}
};
// Write class FilmSet: it owns three Gear objects.
class FilmSet {
public:
    FilmSet(const string& light, const string& camera, const string& actor, int fail) {}
};

int main() {
    int t;
    cin >> t;
    for (int i = 1; i <= t; i++) {
        string light, camera, actor;
        int fail;
        cin >> light >> camera >> actor >> fail;
        cout << "take " << i << '\n';
        try {
            FilmSet set(light, camera, actor, fail);
            cout << "action\n";
            if (fail == 5) throw runtime_error("rain");
            cout << "cut\n";
        } catch (const runtime_error& e) {
            cout << "stop " << e.what() << '\n';
        }
    }
    return 0;
}
