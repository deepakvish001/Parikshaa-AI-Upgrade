## Samasya

**Bonus ko uthaye gaye bags ke ratio me poore rupayon me baanto.**

```text
Input   Output
3 10    5 3 2
3 2 1
```

Total 6 bag hain. Fair hisse 5, 3.33 aur 1.67 hain, to poore hisson ka jod 9 hai. Aakhri rupaya coolie 3 ko jaata hai.

## Samasya samjho

- `bags[i]` baantne me coolie `i` ka weight hai.
- Payments ka jod hamesha theek `money` hota hai.
- Bacha hua `n` se chhota hai, isliye kisi ko do extra rupaye nahi milte.

> **Note:** Floating number lagbhag 16 digits rakhta hai. Yahan payment 18 digits ka ho sakta hai, aur do kate fractions point ke bahut baad hi alag ho sakte hain.

## Hal tak pahuncho

### Example 1: teen barabar coolies

11 rupaye aur bags 4, 4, 4 lo. Har fair hissa 11 × 4 / 12 hai, yaani 3 poore rupaye aur remainder 8. Do rupaye bachte hain. Sab remainders barabar hain, to coolie 1 aur 2 ko milte hain: 4 4 3.

**Kyun ye example?** Barabar remainders dikhate hain ki tie ka niyam tay karta hai kise paisa milega, aur uske liye exact values chahiye.

### Brute force

Sabko neeche round karo, phir har bache rupaye ke liye saare coolies me sabse accha remainder dhoondo. 40000 coolies par ye lagbhag 1.6 billion steps hai.

### Optimal

Har fair hisse ka neeche wala number `total` hi hai. Isliye `money × bags[i]` ko `total` se divide karo: quotient payment hai aur remainder kata fraction guna `total`. Remainders ko poore numbers ki tarah compare karo. Product `10^30` tak jaata hai, to C++ aur C me `__int128`, Java me BigInteger, JavaScript me BigInt lo. Remainder se sort karo, bada pehle, barabar walon me list ka kram rakho, aur pehle `left` coolies ko ek extra rupaya do.

## Code likho

Input padho, `shareBonus` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:coolie-festival-bonus-split-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: hisse ke liye `double` lagana. Chhote input par sahi lagta hai, bade par kai rupaye galat ho jaata hai.

**Jab sab fractions ka neeche wala number ek ho, to remainders compare karo, decimals kabhi nahi.**
