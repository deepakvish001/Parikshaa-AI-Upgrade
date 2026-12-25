## Samasya

**Har starting phrase ke liye score ka farq nikalo jab dono aage sur jodte hue best khelein.**

```text
Input   Output
cabab   1
4       1
3 3     1
2 2     0
4 5
1 1
```

`cabab` me `ab` do baar hai, aur `bab` aur `cab` ek baar. `b` se sirf `ab` move hai, 2 points. Phir Kabir 1 point leta hai, aur `cab` se round khatam. To Meera 1 se aage hai.

## Samasya samjho

- Sur sirf aage (shuru me) judte hain.
- Move ke points naye phrase ka count hain.
- Jo chal sakta hai use chalna padta hai.

> **Note:** Phrase ki value chalne wale player ka best farq hai.

## Hal tak pahuncho

### Example 1: ek lambi line

`dhaa` lo aur aakhri `a` se shuru karo. Pehla move `aa` (count 1) deta hai, phir `haa` (count 1), phir `dhaa` (count 1). Koi choice nahi, to value 1 - 1 + 1 = 1.

**Kyun ye example?** Ek hi count wale forced moves ki chain alternating sum banati hai, to sirf parity maayne rakhti hai.

### Brute force

Starting phrase se game search karo. 100000 suron ki recording me arbon alag phrases hote hain, bahut zyada.

### Optimal

Aage letter jodna suffix automaton ke ek state ke andar chalta hai, ya state se link tree ke kisi child me jaata hai. State ke andar letter forced hai aur count `c` wahi rehta hai. To `T` ko state ki sabse lambi string ki value maano, jahan asli choice hai. `k` letters chhoti string par value even `k` ke liye `T` aur odd `k` ke liye `c - T` hai. Leaf par `T = 0`. Parent ka `T` uske children par best `c - value` hai, child ki sabse chhoti string par. States ko lambe se chhote process karo. Round binary lifting se apna state dhoondta hai aur parity rule lagata hai.

## Code likho

Input padho, `duelScores` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:front-note-duel-over-recording-run]]

Time complexity O(26 · n + (n + q) log n) hai aur extra space O(n log n) hai.

Aam galti: tree ke ek edge ko ek move ginna. Ek edge me hazaaron sur ho sakte hain.

**Barabar value wale forced moves ki chain me sirf length ki parity maayne rakhti hai.**
