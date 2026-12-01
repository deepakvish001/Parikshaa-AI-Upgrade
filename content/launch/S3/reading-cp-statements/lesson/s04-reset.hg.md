C++ ka global array, ya Java ka `static` array, program shuru hone par **sirf ek baar** 0 hota hai. Test 2 wahi dekhta hai jo test 1 chhod gaya.

Neeche version A kabhi reset nahi karta; version B har test se pehle cells 0 se n tak saaf karta hai. Test 2 me version A ko 1 aur 2 ab bhi yaad hain, isliye wo 0 nayi values paata hai.

3 saste, safe fix:

- **Sirf utna reset karo jitna ye test chhoo sakta hai.** Values zyaada se zyaada n hain, to cells 0 se n tak saaf karo: har test O(n).
- Test ke baad **apne badlaav wapas karo**.
- **Har test ka data loop ke andar declare karo**, n ke size ka: `vector<int> cnt(n + 1)` ya `new int[n + 1]`.

Safe nahi: har test me 10^6 `int` values wale global array par `memset(cnt, 0, sizeof cnt)`. t = 10^4 par ye 4·10^10 bytes likhta hai.

Counters, answer variables, `vector`s aur graph adjacency lists (sirf lists 1 se n tak) bhi reset karo.
