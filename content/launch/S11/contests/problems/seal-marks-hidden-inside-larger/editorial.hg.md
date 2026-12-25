## Samasya

**Har seal word ke wo match gino jo chain me kisi doosre match ke andar nahi hain.**

```text
Input    Output
kanana   1 2 0
3
kan
ana
na
```

`kanana` me `na` ke dono gole `ana` ke golon ke andar hain, isliye `na` ko 0 milta hai, `kan` ko 1 aur `ana` ko 2.

## Samasya samjho

- Gola yaani ek word ka ek jagah par match.
- Andar hone ka faisla saare golon se hota hai, unse bhi jo khud mit jaate hain.
- Words alag hain, isliye do gole kabhi bilkul same kadiyan cover nahi karte.

> **Note:** Golon ki total ginti input se bahut badi ho sakti hai, isliye sabko banana nahi hai.

## Hal tak pahuncho

### Example 1: Ek chhoti drawing

`bcbc` lo aur words `bc` aur `cb`. Gole kadi 1-2, 2-3 aur 3-4 par hain. Koi kisi ke andar nahi, to `bc` ke 2 aur `cb` ka 1 bachta hai.

**Kyun ye example?** Sirf overlap se gola nahi mitta; poora dhakna zaroori hai.

### Brute force

Saare gole likho aur har jodi compare karo. `a`, `aa`, `aaa` jaise nested words me lagbhag 10^8 gole bante hain, to unhe likhna bhi bahut slow hai.

### Optimal

Ek end kadi par sirf sabse lamba gola bach sakta hai, kyunki baaki uske andar hain. Fail links wali trie har kadi ka wo sabse lamba word linear time me deti hai. Kadi `i` par khatam gole ko sirf `i` ya baad me khatam hone wala gola dhak sakta hai. Isliye right se left chalo aur dekhe gaye lambe golon ka sabse chhota start rakho. Abhi wala gola tabhi bachta hai jab uska start strictly chhota ho.

## Code likho

Input padho, `seenStamps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:seal-marks-hidden-inside-large-run]]

Time complexity O(|s| + total word length) hai aur extra space O(total word length · 26 + |s|) hai.

Aam galti: Har kadi par saari fail links chalna, jo nested words par quadratic hai.

**Jab sirf sabse bade match chahiye, to har end par ek candidate rakho aur ek sweep karo.**
