## Samasya

**Wo pehli chaalein gino jo saamne wale ko haarne wali position me chhodti hain.**

```text
Input       Output
5 2         2
4 0 1 3 5
```

Sample 1 me lift 2 floors neeche jaati hai, to floor 2 aur 3 odd floors hain aur unka XOR 2 hai. Floor 3 ko 3 se 1 kar sakte hain, ya floor 2 ko floor 4 ki chairs se 1 se 3. To 2 jeetne wali chaalein hain.

## Samasya samjho

- Floor `i` ki wheelchair abhi floor(i / k) baar chal sakti hai.
- Ek chaal ek floor se kitni bhi chairs le sakti hai, do floors se nahi.
- Pile badh bhi sakti hai, kyunki upar se chairs aati hain.

> **Note:** floor(i / k) ka even-odd matter karta hai, i ka apna nahi.

## Hal tak pahuncho

### Example 1: ek odd floor ek even floor ke neeche

k ko 1 lo aur floors par 0, 1, 3 chairs. Odd floor 1 par 1 chair hai, to XOR 1 hai. Floor 1 ko 0 karna jeetata hai. Floor 2 se floor 1 ko 1 se 0 karna padta, jo ghatana hai, to possible nahi. Jeetne wali chaal 1 hai.

**Kyun ye example?** XOR chhoti pile maangta hai, aur wo sirf odd floor khud de sakta hai.

### Brute force

Game ki har position search karo. Kuch hi chairs par positions ki ginti phat jaati hai.

### Optimal

floor(i / k) ko chair ki height bolo. Agar koi player even height se chairs bhejta hai, wo odd height par pahunchti hain, aur opponent unhi chairs ko aage bhej sakta hai, to kuch nahi badalta. Isliye sirf odd height wali piles Nim piles jaisi hain, aur unka XOR x zero na ho to chaalne wala jeetta hai. x ko zero karne wali chaalein gino. Odd floor i ko a[i] XOR x tak ghata sakte hain agar wo chhota hai. Height 2 ya zyada wala even floor i, floor i - k ko a[i-k] XOR x tak badha sakta hai, agar zaroori t 1 se a[i] ke beech hai. Har floor zyada se zyada ek chaal deta hai.

## Code likho

Input padho, `winningMoves` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:wheelchair-game-down-the-lift-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: ordinary Nim ki tarah sirf ghatane wali chaalein ginna.

**Staircase game me wo chaalein dhoondo jinhe opponent wapas copy kar sake; wo ginti me nahi aatin.**
