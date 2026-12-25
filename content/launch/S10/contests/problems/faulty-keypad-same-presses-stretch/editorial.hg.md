## Samasya

**Do starting positions ke liye batao ki dono stretch kitne lambe tak ek tay number har digit me jod kar ek doosre me badle ja sakte hain.**

```text
Input      Output
8 4        3
89015634   2
1 2        6
1 5        1
3 3
4 8
```

`89015634` me padosiyon ke differences `1,1,1,4,1,7,1` hain. Position 1 aur 2 se ye `1,1,1` aur `1,1,4` padhte hain: do barabar hain, to jawab 3 digits hai.

## Samasya samjho

- Number `k` poore stretch ke liye ek hi hai.
- Jod ghoom jaata hai: 9 ke baad 0 aata hai.
- Stretch `s` ke end se aage nahi jaana chahiye.

> **Note:** Ek digit hamesha ek digit se match karta hai, to koi jawab 0 nahi hota.

## Hal tak pahuncho

### Example 1: ghoomne wali chhoti string

`789012` aur starts 1 aur 4 lo. Differences `1,1,1,1,1` hain. Dono starts `1,1` padhte hain, phir doosra khatam ho jaata hai. To jawab 3 hai, stretches `789` aur `012`, `k = 3` ke saath.

**Kyun ye example?** 9 se 0 ka kadam bhi modulo 10 lene par baaki kadmon jaisa 1 difference deta hai.

### Brute force

Pehle digit pair se `k` tay karo aur dono stretch par chalo. Ek sawaal 100000 steps le sakta hai, aur sawaal 50000 hain.

### Optimal

Do padosiyon me `k` jodne se unka difference modulo 10 nahi badalta. Isliye do stretch tabhi match karte hain jab unki difference lists barabar hon, aur `L` digits ke stretch me `L - 1` differences hote hain. Difference list ek baar banao aur uske prefixes ka hash lo. Har sawaal me sabse lambi length binary search karo jiske dono hash milte hon, limit baad wale start se, aur 1 jodo. Bada prime modulus aur random base lo.

## Code likho

Input padho, `longestSame` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:faulty-keypad-same-presses-str-run]]

Time complexity O((n + q) log n) hai aur extra space O(n) hai.

Aam galti: overflow se modulo 2^64 par hash karna. Thue-Morse pattern wale differences alag stretches ko barabar dikha dete hain.

**Jab poora block ek number se khisak sakta ho, to uske differences milaao.**
