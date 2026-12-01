`for` ke andar `while` O(n^2) jaisa dikhta hai. Hai nahi. Loops mat gino, har pointer ki chaal gino.

- `r` 0 se n - 1 tak jaata hai: theek n chaalein.
- `l` 0 se shuru hota hai aur sirf upar jaata hai. Wo kabhi n ke paar nahi jaata. To **poore** run me `while` ki body kul milakar zyada se zyada n baar chalti hai.

Har element window me ek baar aata hai, jab `r` us tak pahunchta hai. Wo zyada se zyada ek baar jaata hai, jab `l` uske aage nikalta hai. Ye zyada se zyada 2n kadam hain. Har kadam O(1) kaam ke saath scan **O(n)** hai.

Ek `while` kai baar chal sakta hai, jaise jab 5 chudiyan ek saath gayin. Par wo chaalein hamesha ke liye kharch ho gayin. Ye **amortised** analysis hai: ek kadam dheema ho sakta hai, par saare kadamon ka total chhota hai.

Worked example 2 me, S = 40 ke saath, `r` 10 baar chala aur `l` 6 baar: 16 chaalein. Brute force ne 34 additions kiye. n = 2·10^5 ke liye window zyada se zyada 4·10^5 chaalein chalti hai. Brute force 2·10^10 tak chal sakta hai.

Proof ko ek hi baat chahiye: `l` kabhi peeche nahi jaata. Agar tumhara code `l` ko kisi pehle ki jagah wapas le jaata hai, to bound khatam, aur scan phir O(n^2) ho sakta hai.

Memory sum ya count ke liye O(1), count array ke liye O(alphabet), aur map ke liye O(distinct values) hai.

> **Note:** atMost(k) - atMost(k - 1) scan do baar chalata hai. Ye 2 · O(n) hai, phir bhi O(n).
