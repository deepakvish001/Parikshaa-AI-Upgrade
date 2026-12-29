Tumhe letter tiles word `s` ke roop me diye hain; kuch letters repeat hote hain. **Saare tiles use karne wale har alag word ko dictionary order me ek line me ek print karo, phir alag words ki ginti.** Same letter wale do tiles badalne se naya word nahi banta: tiles `a a b` ke words `aab`, `aba`, `baa` hain.

**Sorted** tiles `a` par recursive function `buildArrangements(a, used, cur, out)` likho (Python aur C me: `build_arrangements`):

- `used[i]` batata hai ki tile `i` `cur` me hai ya nahi;
- saare tiles lag jaayein to `cur` ek word hai: save karo;
- warna `i` ko `0` se `n − 1` tak chalao aur free tile `a[i]` ko agli jagah try karo. Jab `i > 0`, `a[i] = a[i − 1]` aur tile `i − 1` abhi use **nahi** hua, to tile `i` skip karo.

Word me zyada se zyada 9 letters aur 70000 alag arrangements hain.
