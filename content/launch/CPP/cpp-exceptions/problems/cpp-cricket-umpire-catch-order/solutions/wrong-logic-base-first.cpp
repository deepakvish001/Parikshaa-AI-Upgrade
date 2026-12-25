#include <exception>
#include <iostream>
#include <stdexcept>
#include <string>
using namespace std;

struct PitchInvader : exception {
    string text;
    explicit PitchInvader(int v) : text("dog on the pitch " + to_string(v)) {}
    const char* what() const noexcept override { return text.c_str(); }
};

void bowl(int code, int value) {
    string v = to_string(value);
    switch (code) {
        case 1: throw out_of_range("beyond the rope " + v);
        case 2: throw invalid_argument("front foot " + v);
        case 3: throw length_error("too many bouncers " + v);
        case 4: throw domain_error("field setting " + v);
        case 5: throw overflow_error("score board full " + v);
        case 6: throw runtime_error("covers on " + v);
        case 7: throw PitchInvader(value);
        case 8: throw value;
        case 9: throw "appeal";
        case 10: throw 2.5;
        default: return;
    }
}

string umpireCall(int code, int value) {
    try {
        bowl(code, value);
        return "runs " + to_string(value);
    } catch (const logic_error& e) {
        return string("rule: ") + e.what();
    } catch (const out_of_range& e) {
        return string("review: ") + e.what();
    } catch (const invalid_argument& e) {
        return string("no ball: ") + e.what();
    } catch (const logic_error& e) {
        return string("rule: ") + e.what();
    } catch (const overflow_error& e) {
        return string("scoreboard: ") + e.what();
    } catch (const runtime_error& e) {
        return string("rain: ") + e.what();
    } catch (const exception& e) {
        return string("other: ") + e.what();
    } catch (int n) {
        return "signal " + to_string(n);
    } catch (...) {
        return "unknown";
    }
}

int main() {
    int q;
    cin >> q;
    while (q--) {
        int code, value;
        cin >> code >> value;
        cout << umpireCall(code, value) << '\n';
    }
}
