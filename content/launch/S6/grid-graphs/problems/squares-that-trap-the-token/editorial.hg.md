## Samasya

**Wo khaali squares ginna jahan se token board ke kinare tak kabhi nahi pahunch sakta.**

```text
Input   Output
3 4     1
.#..
#.#.
.#..
```

Row 2, column 2 wala square pegs se ghira hai, to uska token hil nahi sakta. Baaki saare khaali squares kinare par hain aur bahar dhakele ja sakte hain.

## Samasya samjho

- Kinare wala khaali square kabhi trap nahi hota.
- Move sirf side se hota hai, to corner par chhoote do pegs raasta band hi rakhte hain.
- Khaali squares ka ek juda group ya to poora trap hai ya poora azaad.

> **Note:** Sawaal kinare tak pahunchne ka hai, aur moves ulte bhi chal sakte hain.

## Hal tak pahuncho

### Example 1: darwaaze wali aur bina darwaaze wali jagah

3 by 4 board lo jiski rows `####`, `#..#` aur `####` hain. Koi khaali square kinare par nahi, to beech ke dono squares trap hain aur jawab 2 hai. Row 2 ke right end ka peg hata do, to wo naya square exit ban jaata hai aur jawab 0 ho jaata hai.

**Kyun ye example?** Ek peg poore group ki kismat tay karta hai, isliye squares ko sirf padosi dekh kar alag alag nahi parakh sakte.

### Brute force

Har khaali square se alag search chalao jab tak kinara na mile. Bade khule hisse me wahi squares baar baar chale jaate hain, jo board size ke square ke hisaab se badhta hai.

### Optimal

Sawaal ko ulta karo. Har khaali kinare wala square exit hai. Shuru me un sabko ek stack par daalo aur mark karo. Wahan se khaali padosiyon me failo. Jo bhi mark hua wo bahar ja sakta hai. Aakhir me bache unmarked khaali squares trap hain, unhe gino. Har square ek hi baar handle hota hai.

## Code likho

Input padho, `trappedSquares` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:squares-that-trap-the-token-run]]

Time complexity O(n · m) hai aur extra space O(n · m) hai.

Aam galti: sirf upar aur neeche ki rows se shuru karna aur dono side columns bhool jaana.

**Jab exit bahut saare hon to sabse ek saath shuru karo.**
