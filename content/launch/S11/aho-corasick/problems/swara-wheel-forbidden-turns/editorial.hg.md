## Samasya

**n swaron ke wo pahiye gino jo ghumane par same maane jaate hain aur kabhi forbidden phrase nahi gaate.**

```text
Input   Output
6 6     5
R
G
M
P
D
NN
```

Sirf `S` aur `N` hain aur `NN` mana hai, to chhe jagahon se paanch alag pahiye bante hain, jo `N` ki ginti se likhe hain: ek bina kisi ke, ek jisme ek hai, do jinme do hain aur ek jisme teen hain.

## Samasya samjho

- Pahiya hamesha gaaya jaata hai, to phrase jod ke paar ja sakta hai aur kai chakkar laga sakta hai.
- Ghumayi hui copies ek hi pahiya hain.
- n ek billion ho sakta hai, to pahiye par chalna mumkin nahi.

> **Note:** Length d ki acchi string safe automaton states ke beech theek d steps ki ek closed walk hai.

## Hal tak pahuncho

### Example 1: do jagah

`n = 2` lo, sirf `S` aur `N`, aur `NN` mana. Acchi strings `SS`, `SN` aur `NS` hain. 0 se ghumane par saari 3 unchanged rehti hain. 1 se ghumane par sirf `SS`. Average (3 + 1) / 2 = 2 pahiye.

**Kyun ye example?** `SN` aur `NS` ek pahiya hain, par `SS` akela hai, isliye 3 ko 2 se seedha bhaag dena galat hota.

### Brute force

Saari 7^n strings likho, har ek ko dohra kar check karo, aur ek rotation rakho. Sirf bahut chhote n par chalta hai.

### Optimal

Automaton banao aur safe states rakho, zyada se zyada 16. A me gino ki kitne swar ek safe state se doosri me le jaate hain. String ko hamesha dohrane par wo ek hi state me set hoti hai, to length d ki acchi string ek closed walk hai, aur unki ginti A^d ka trace hai. Burnside's lemma se pahiyon ki ginti saare n ghumaavon par har ghumaav se bachne wali strings ka average hai. r se ghumana gcd(r, n) period wali strings ko bachata hai, aur phi(n/d) ghumaavon ka gcd d hota hai. To n ke divisors par phi(n/d) · trace(A^d) jodo aur n ke inverse se guna karo. Har power chhote divisor ki power se banti hai.

## Code likho

Input padho, `countWheels` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:swara-wheel-forbidden-turns-run]]

Time complexity O(√n + D · S³ · log n), D divisors of n and S ≤ 16 states hai aur extra space O(D · S²) hai.

Aam galti: sirf ek chakkar me saaf strings ginna. Jod ke paar wala phrase nikal jaata hai.

**Hamesha dohrana matlab closed walks, aur ghumana matlab Burnside.**
