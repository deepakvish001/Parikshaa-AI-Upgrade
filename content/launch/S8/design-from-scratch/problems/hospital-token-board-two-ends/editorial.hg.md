## Samasya

**Zyada se zyada k tokens ki line rakho jo dono siron se badle aur apna sum jaane.**

```text
Input         Output
7 3           -1
pushright 5   -1
pushright 8   -1
pushleft 2    15
total         2
pushright 9   5
popleft       17
total
```

Line 2 5 8 hai, sum 15. 9 ka push left se 2 hatata hai. Phir 5 pop hota hai, to 8 aur 9 se 17.

## Samasya samjho

- Bhare board par push doosre sire ka token hatata hai.
- Push hataya hua token ya `-1` lautata hai.
- Sum 10^14 tak ja sakta hai.

> **Note:** Design round me poochho ki bhara container kya kare. Mana karna aur overwrite karna dono theek hain, par alag hain.

## Hal tak pahuncho

### Example 1: do jagah wala board

2 jagah lo. Right par 4 aur left par 6 push karo: line 6 4 hai. Ab right par 1 push karo. Board bhara hai, to left se 6 jaata hai, aur line 4 1 hai, sum 5.

**Kyun ye example?** Jo token jaata hai wo us taraf hai jahan push nahi kiya, ye ulta ho jaana aasaan hai.

### Brute force

List lo, har sire ke badlav par khiskao aur har total par saare tokens jodo. 100000 jagah par ye billions of steps hai.

### Optimal

Tokens ko `head` aur `held` wali ring me rakho. Left push `head` ko ek peeche karta hai; right push aakhri token ke baad likhta hai. Pop ulta karte hain. Bhare board par push pehle doosra sira pop karta hai, to token ek hi jagah se nikalte hain. Har entry aur exit par sum badlo, aur 64 bits me rakho.

## Code likho

Ek `TokenBoard` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:hospital-token-board-two-ends-run]]

Time complexity O(1) for each operation hai aur extra space O(k) hai.

Aam galti: sum ko 32-bit integer me rakhna.

**Jawab ko baar baar nikalne ke bajaye update karte raho.**
