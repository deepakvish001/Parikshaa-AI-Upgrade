## Samasya

**Badge numbers ki wo lines gino jo har likha sum aur XOR deti hain.**

```text
Input      Output
5          2
8 9 7 13
6 5 7 13
```

Notes se AND 1, 2, 0 aur 0 nikalte hain. Ye pehle badge ke har bit ko tay kar dete hain, sirf 4 wale bit ko chhodkar, jise chaaron XOR values palatti hain. To do lines fit hoti hain.

## Samasya samjho

- `s[i]` aur `x[i]` dancers `i` aur `i + 1` ke baare me hain.
- Badge number koi bhi non-negative integer ho sakta hai.
- Galat note se ginti 0 ho sakti hai.

> **Note:** Do numbers jodna unka XOR aur phir unke carry jodna hai, to `a + b = (a ^ b) + 2(a & b)`.

## Hal tak pahuncho

### Example 1: teen dancers, ek bit

Sum 1 aur 1, XOR values 1 aur 1 lo. Dono AND 0 hain aur bit 0 har step par palatta hai, to koi note use tay nahi karta. Pehla badge 0 ya 1 hai, lines 0, 1, 0 aur 1, 0, 1 banti hain. Ginti 2 hai.

**Kyun ye example?** Bit tabhi free hai jab har ek XOR me wo ho.

### Brute force

Pehle sum tak har pehla badge try karo aur XOR values par chalo. Sum do billion tak ho sakta hai, bahut slow.

### Optimal

Har note se `both = (s − x) / 2` lo; ye poora number ho, negative na ho, aur `x` ke saath koi bit share na kare. Badge `i`, `first ^ p` hai, jahan `p` pichhli `x` values ka XOR hai. Jahan `x` ka bit 0 hai, badge ka bit `both` ke bit ke barabar hai, to pehle badge ka bit `both ^ p` hai. Tay bits ka mask aur unki values rakho; takraav par 0. Warna jawab 2 ki power, neeche ke 30 me se free bits ki ginti.

## Code likho

Input padho, `countLines` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:dandiya-line-from-sum-and-mix-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: har note ko akele jaanchna aur do notes ke forced bits kabhi na milana.

**Sum aur XOR se AND milta hai, aur phir har bit akela hota hai.**
