## Samasya

**Moves se a b c ginti ko x y z banao, ya batao ki nahi ho sakta.**

```text
Input         Output
5 4 0 0 2 7   5
              CBCCC
```

Dibba C ko chaar moves aur dibba B ko ek milta hai. 5 4 0 se 4 3 2, 3 5 1, 2 4 3, 1 3 5 aur phir 0 2 7.

## Samasya samjho

- Ek move ek dibbe me 2 jodta hai aur baaki do me se 1-1 nikaalta hai, to total nahi badalta.
- Move ko do bhare dibbe chahiye.
- List ki lambai 300000 tak kuch bhi ho sakti hai.

> **Note:** Jawab ek nahi hota; checker koi bhi sahi list maanta hai.

## Hal tak pahuncho

### Example 1: ek chhoti state

Start 2 1 0, target 1 0 2. Badlaav -1, -1, 2 hain. Teeno ka mod 3 remainder 2 hai. Sabse chhota K 1 hai: sirf C ko ek move. Move C: 1 0 2. Ho gaya.

**Kyun ye example?** Koi bhi badlaav 3 ka multiple nahi, phir bhi ho jaata hai.

### Brute force

Saari states breadth-first search se khojo. Lagbhag S squared ka aadha, yahan paanch billion.

### Optimal

Pehle total jaancho, phir ye ki teeno badlaav ka mod 3 remainder ek ho, phir ye ki start me do dibbe bhare hon (jab kuch badalna ho). Sabse chhota K lo jo har giraavat se chhota na ho aur jisme (d + K) 3 se kate. Har dibbe ko (d + K)/3 moves do; kam se kam ek ko kuch nahi milta, isiliye koi bhi sambhav baaki move kar sakte ho.

## Code likho

Input padho, `binMoves` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-three-mail-bins-exact-co-run]]

Time complexity O(S) hai aur extra space O(S) hai.

Aam galti: saare letters ek dibbe wali dead state bhool jaana, ya ye jaanche bina moves likhna ki dono source dibbon me letter hai.

**Invariant batata hai "nahi"; moves ki ginti batati hai "kaise".**
