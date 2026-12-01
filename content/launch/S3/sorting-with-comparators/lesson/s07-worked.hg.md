Hal kiye udaharan 1 se 4 `sort`, lambdas, comparators aur stable sort wale sections me hain. 5th jaal aur surakshit aadatein 1 program me rakhta hai.

**Hal kiya udaharan 5: comparator jaancho, overflow dekho, aur 2 keys ko 1 number me pack karo.**

1. **Apne aap se test.** `lessThan(5, 5)` false hai, jaisa hona chahiye. `lessOrEqual(5, 5)` true hai: 5, 5 se pehle aa jaata, to `<=` koi sort chalne se pehle hi toota hua hai.
2. **Overflow.** a = 2000000000 aur b = −2000000000 ke liye asli farq 4000000000 hai. `int` me ye ghoom kar −294967296 ban jaata hai, ek negative number, to `a - b` daava karta hai ki a < b. `Integer.compare(a, b)` 1 deta hai: a bada hai. C++ me ye ghatana khud undefined hota, isliye program `long long` me kaam karta hai.
3. **Packing.** Har value aur uska index 1 number me jaate hain: `value · 1000000 + index`. Values fit hoti hain, aur index 1000000 se chhota hai, to numbers sort karna value se sort karta hai aur barabari index se todta hai. Ye primitives ke saade sort se stable nateeja hai. Keys pehle shuffle hoti hain aur output nahi badalta: achhe sort ka nateeja kabhi input ke kram par nirbhar nahi karta.

> **Note:** Packing ke liye seema jaanchni padti hai. Agar values 10^9 tak aur indices 10^6 tak jaate hain, to `value · 1000000 + index` lagbhag 10^15 tak pahunchta hai, `long` ki seema lagbhag 9.2 · 10^18 se bahut neeche. Negative values ko pehle offset chahiye, jaise `value + 10^9`.
