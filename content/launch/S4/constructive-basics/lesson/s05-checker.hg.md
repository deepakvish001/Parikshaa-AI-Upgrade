Construction 2 tarah se galat ho sakti hai: idea kisi n ke liye fail hota hai, ya code me kisi n ke liye bug hai. Ek **checker** dono pakadta hai. Ye ek function hai jo input aur tumhara output leta hai aur haan ya na kehta hai, wahi kaam jo judge ka checker karta hai.

Achha checker **har token** check karta hai, is order me:

1. **Ginti.** Theek n numbers, na zyaada na kam. Ek extra number ya ek ghata hua number Wrong Answer hai, chahe baaki perfect ho.
2. **Range.** Har value limits ke andar hai: permutation ke liye 1..n, zyaada se zyaada 10^9 agar statement aisa kahe, positive agar wo positive kahe.
3. **Dohraav.** Agar values distinct honi chahiye, ya ek permutation banaani chahiye, to har value ko ek `seen` array me mark karo.
4. **Property.** Ab jaakar asli rule check karo: koi fixed point nahi, sum, gaps, divisibility.
5. **-1 wali side.** Jab tum -1 print karte ho, checker ke paas verify karne ko kuch nahi hota. Iski jagah chhote inputs par brute force se milaao.

Phir tum construction ko **stress** karte ho. Ek loop 1 se kuch sau tak ke har n ke liye builder ko bulata hai, har jawab par checker chalata hai aur pehli galti par rukta hai. Checker ko kuch galat jawab bhi do aur pakka karo ki wo unhe reject kare: bug wala checker har cheez ko haan kehta hai.

Ye code apni solution file me hi rakho, par pakka karo ki ye judge par na chale. C++ me ise `#ifdef LOCAL` ke andar rakho aur ghar par `-DLOCAL` ke saath compile karo. Judge `LOCAL` define nahi karta, to wahan ye code compile bhi nahi hota. Java me self-test ko ek static method ki tarah likho jo `true` return kare, aur use `assert` ke through bulao. Ye tabhi chalta hai jab tum Java ko `java -ea Main` se chalaate ho, aur judge bina `-ea` ke chalaata hai.

```cpp
#ifdef LOCAL
void selfTest() {
    for (int n = 1; n <= 300; n++) assert(check(n, build(n)) == "");
    assert(check(5, {2, 3, 4, 5, 6}) != "");      // a wrong answer must be rejected
    cerr << "self-test: all ok\n";
}
#endif

int main() {
#ifdef LOCAL
    selfTest();
#endif
    // read, build, print
}
```

```java
static boolean selfTest() {
    for (int n = 1; n <= 300; n++) if (!check(n, build(n)).isEmpty()) return false;
    if (check(5, new long[]{2, 3, 4, 5, 6}).isEmpty()) return false;   // must be rejected
    System.err.println("self-test: all ok");
    return true;
}

public static void main(String[] args) throws IOException {
    assert selfTest() : "self-test failed";            // runs only with java -ea Main
    // read, build, print
}
```

Self-test `cerr` aur `System.err` par print karta hai, normal output par nahi. To local run bhi theek wahi print karta hai jo judge dekhega, aur tum use kisi sample ke expected output se milaa sakte ho.

Checker ko sirf haan ya na nahi, ek wajah return karne do: "expected 5 numbers, got 4", "9 is repeated", "2 divides 4". Jab stress loop rukta hai, wajah aur n batate hain ki kya theek karna hai. **Hal kiya udaharan 4** isi tarah bana ek poora program hai.
