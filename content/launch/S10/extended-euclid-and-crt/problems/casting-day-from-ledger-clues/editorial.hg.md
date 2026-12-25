## Samasya

**Batao ki clues se koi din nahi, ek din ya bahut din bachte hain, aur ye kis clue par saaf hua.**

```text
Input   Output
100 5   4 67
4 3
6 1
5 2
7 4
3 1
```

Clues ek ke baad ek judte hain. Sahi din 25 se 8, phir 2, phir sirf din 67 reh jaate hain. Paanchva clue 67 ke liye sahi hai, to jawab `4 67` hai.

## Samasya samjho

- Clue `i` ka matlab `X % p_i = r_i` hai.
- Din 1 aur `N` ke beech hai, to sirf wahi din ginte hain.
- Output ka pehla number batata hai ki teen me se kaunsa case hai.

> **Note:** Baad ka clue aakhri din ko bhi khatam kar sakta hai, isliye jaldi padhna band nahi kar sakte.

## Hal tak pahuncho

### Example 1: common factor wale divisors

`N = 60` lo, clues "4 ke multiple se 1 zyada" aur "6 ke multiple se 3 zyada". Dono taraf odd hona chahiye, jo hai. Din 9, 21, 33, 45, 57 hain, to juda hua clue 12 se remainder 9 hai, aur 5 din fit hote hain.

**Kyun ye example?** Divisors 4 aur 6 coprime nahi hain, aur juda hua divisor 12 hai, 24 nahi.

### Brute force

1 se `N` tak har din rakho aur galat din kaato. `N` 10^18 ke paas ho to ye memory me aa hi nahi sakta.

### Optimal

Do clues ek banate hain: `rem + mod·t ≡ r (mod p)` ko gcd aur modular inverse se solve karo, ya pata chalega ki namumkin hai. Naya divisor lcm hai. Jab lcm `N` se bada ho, to zyada se zyada ek din bachta hai, to wo din nikaalo aur range check karo. Ek din bachne par use fix karo aur baaki clues seedhe check karo.

## Code likho

Input padho, `castingDay` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:casting-day-from-ledger-clues-run]]

Time complexity O(n · log N) hai aur extra space O(1) hai.

Aam galti: dono divisors 10^18 ke paas hon tab `mod · t` ko 64 bit me overflow hone dena.

**Jaise hi range me ek hi jawab reh sake, modulus badhana band karo.**
