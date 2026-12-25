## Samasya

**Sabse kam tamatar batao jo chadhane par saare buyers serve hon aur kam se kam `F` bachein.**

```text
Input   Output
4 20    42
11 3
11 3
11 3
11 3
```

20 se chaar ek jaise buyers ke saath peeche chalne par 25, 30, 36 aur 42 milte hain. To 42 sabse kam hai.

## Samasya samjho

- Buyer pehle stock par nirbhar hissa leta hai, phir pakka `c`.
- Stock kabhi 0 se neeche nahi jaana chahiye.
- `10^15` se bade jawab `-1` likhe jaate hain.

> **Note:** Hissa neeche round hota hai, to peeche wala step dhyan se banao.

## Hal tak pahuncho

### Example 1: aadha hissa lene wale do buyers

`F = 2`, buyers `(2, 0)` aur `(2, 1)` lo. Aakhri buyer se pehle hisse ke baad `m = 3` bachna chahiye, to `s = 3 + 2 = 5`. Pehle buyer se pehle `m = 5`, to `s = 5 + 4 = 9`. Check: 9 se 5 bachte hain, phir 5 se 3 aur 2.

**Kyun ye example?** Isse dikhta hai ki har buyer ko bas utna chahiye jitna uske baad walon ko chahiye.

### Brute force

Stock guess karo, buyers ko aage ki taraf serve karo aur guesses ki range aadhi karo. Isme buyers par karib 50 passes lagte hain. 0, 1, 2 aise aazmana bahut slow hoga.

### Optimal

Buyer se pehle zyada rakhne par baad me kabhi kam nahi bachta. To ek number ke saath peeche chalo, yaani zaroori sabse kam stock. Buyer ko `m = need + c` hisse ke baad bachana hai. `s` me se `ceil(s(d-1)/d)` bachta hai, jo `m` ya zyada theek tab hota hai jab `s(d-1) > (m-1)d`. Aisa sabse chhota `s` hai `m + floor((m-1)/(d-1))`. `m = 0` ho to kuch nahi chahiye. Peeche chalte hue zarurat ghatti nahi, to `10^15` paar hote hi ruk sakte ho.

## Code likho

Input padho, `morningStock` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:morning-stock-before-shares-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: `m*d/(d-1)` ya `m + m/(d-1)` likhna, jo `d - 1` se `m` poora divide hone par ek zyada deta hai.

**Jab process ka nateeja start ke saath sirf badhta ho, to use ulta chalao aur har step par sabse chhoti value lo.**
