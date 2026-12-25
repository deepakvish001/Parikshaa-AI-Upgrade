## Samasya

**Typed text ko blank, saaf poora amount, sirf shuru se amount jaisa, ya rejected mein baanto.**

```text
Input     Output
4         ok 250
"250"     check 12
"12rs"    blank
" "       reject
"rs 40"
```

`250` poora convert hota hai. `12rs` poora fail hai par `12` se shuru hai. Spaces blank hain. `rs 40` letter se shuru hota hai.

## Samasya samjho

- Convert karne se pehle blank check karo, kyunki `Number` use `0` bana deta hai.
- `+text` poora text padhta hai; `parseInt` pehle galat character par ruk jaata hai.

> **Note:** `"1e3"` aur `"0x1e"` `Number` ke liye numbers hain, jabki `parseInt` sirf pehla digit padhta hai.

## Hal tak pahuncho

### Example 1: peeche kuch laga price

`"7.5"` lo. Ye blank nahi. `+"7.5"` `7.5` hai, jo poora number nahi, to rule 2 fail. `parseInt` `7` padhta hai aur point par rukta hai, to jawab `check 7`. Ab `"0x10"` lo: `+` ise base sixteen mein padhkar `16` deta hai, to jawab `ok 16`.

**Kyun ye example?** dono functions ek doosre se alag bolte hain, aur rules ka order batata hai kaun jeetega.

### Brute force

Characters khud scan karke sign, point, exponent aur `0x` form sambhal sakte ho. Ye kai cases wala chhota parser hai, aur JavaScript mein dono reading pehle se bani hain.

### Optimal

Pehle trim: khaali bache to `blank`. Phir `+text` se convert karo aur tab maano jab `Number.isInteger` true ho aur negative na ho. Jo text number nahi wo `NaN` deta hai, jo integer nahi, to aage badho. Phir `parseInt(text, 10)` shuru ke digits padhta hai; `m >= 0` `NaN` aur negative dono ke liye false hai, to dono reject.

## Code likho

Input padho, `readFee` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * L) hai aur extra space O(1) hai.

Aam galti: blank test chhod dena, jisse khaali box `ok 0` maan liya jaata hai.

**`Number` poora text parakhta hai, `parseInt` sirf shuruaat, aur khaali text `0` banta hai.**
