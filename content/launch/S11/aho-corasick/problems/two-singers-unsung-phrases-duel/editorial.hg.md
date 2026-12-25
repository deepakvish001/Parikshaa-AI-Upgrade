## Samasya

**Har opening ke liye batao ki perfect khel me kaun jeetta hai aur muqabla kitna lamba chalta hai.**

```text
Input   Output
2 4 4   LOSE 1
aa      WIN 4
aba     LOSE 3
abb     WIN 2
bbb
ab
b
bb
a
```

`ab` me koi safe note nahi, to wo 1 me haarta hai. `a` usme ja sakta hai aur 2 me jeetta hai. `bb` ko `a` gaana hi padta hai aur wo 3 me haarta hai, to `b` 4 me jeetta hai.

## Samasya samjho

- Haarne wala wo hai jo banned phrase poora karta hai.
- Jeetne wala jaldi karta hai aur haarne wala der, isliye dono numbers tay hain.
- Jo muqabla koi zabardasti khatam nahi kara sakta wo `FOREVER` hai.

> **Note:** Aage ke khel ke liye tune ki sirf matcher state matter karti hai.

## Hal tak pahuncho

### Example 1: ek choice jo khel bacha leti hai

Letters `a`, `b` aur ek phrase `aa` ke saath, `a` ke baad agla player `b` gaata hai. Phir dono letters safe hain, aur dono hamesha `b` gaa sakte hain, to result `FOREVER` hai.

**Kyun ye example?** Ek safe loop kaafi hai ki player kabhi na haare, chahe doosre moves khatarnaak hon.

### Brute force

States ko round by round settle karo: round d me wo dhoondo jo theek d notes me khatam hoti hain. Lambi majboori wali line me utne hi rounds lagte hain jitni states.

### Optimal

Automaton banao aur phrase wali states hata do. Har state ke safe moves gino. Jinke zero hain wo `LOSE 1` hain. Settle hui states ko usi kram me process karo jisme wo settle hui. Jis state se haarne wali state me move hai wo jeetti hai, us state se ek note baad. Jeetne wala successor sirf bache moves ki ginti ghatata hai; wo zero ho to state haarti hai, sabse aakhri aur sabse dheeme ke ek note baad. States badhte turns ke kram me settle hoti hain, isliye pehla haarne wala successor sabse tez jeet hai aur aakhri jeetne wala successor sabse lamba bachav. Jo kabhi settle nahi hoti wo `FOREVER` hain.

## Code likho

Input padho, `gameResults` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-singers-unsung-phrases-due-run]]

Time complexity O(k · L + Q), L and Q are the total lengths of the phrases and openings hai aur extra space O(k · L) hai.

Aam galti: depth-first search se solve karna jo stack par padi state ko haar maan le. Cycles se aise results galat ho jaate hain.

**Cycles wale games khatam positions se peeche solve hote hain.**
