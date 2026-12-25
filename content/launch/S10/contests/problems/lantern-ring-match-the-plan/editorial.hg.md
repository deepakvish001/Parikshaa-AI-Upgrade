## Samasya

**Ring ke wo turns gino jo kuch presses ke baad plan se mil sakte hain, aur sabse kam presses batao.**

```text
Input     Output
4 10      1 2
1 5 2 5
7 4 7 3
```

1 se ghumane par frame 5, 2, 5, 1 dikhta hai, aur plan inme se har ek me 2 jodne se banta hai.

## Samasya samjho

- Turn lanterns ko ghumata hai par ring par unka kram wahi rehta hai.
- Presses har lantern me ek hi value jodte hain, mod m.
- Turn tay ho to presses ki ginti jagah 0 se tay ho jaati hai.

> **Note:** Presses ki million tak values ho sakti hain, to har ek ke liye search karna bahut slow hai.

## Hal tak pahuncho

### Example 1: ek ring jo wrap hoti hai

m = 5, frame 3, 4, 1 aur plan 0, 3, 4 lo. Frame ke differences mod 5 hain 1, 2, 2. Plan ke 3, 1, 1. Ring 1, 2, 2 me 3, 1, 1 nahi hai, to jawab 0 -1. Plan 3, 0, 1 ho to differences 2, 1, 2 hain, turn 2 par milte hain, aur presses (3 − 1) mod 5 = 2.

**Kyun ye example?** Differences me mod dikhta hai, aur seedha minus karne par negative number aata.

### Brute force

Har turn ke liye jagah 0 se presses nikaalo aur har jagah check karo. Lagbhag sab barabar wali rings me ye n² steps hai.

### Optimal

Har lantern me x jodne se agle lantern tak ka difference mod m nahi badalta. Aur saare differences mil jaayein to ek hi x sab jagah fit hota hai. Isliye plan ke n differences ko frame ke differences (do baar likhe, aakhri element ke bina) me prefix function se dhundho. r se shuru har match ke liye x = (b[0] − a[r]) mod m.

## Code likho

Input padho, `lanternTurns` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:lantern-ring-match-the-plan-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: poore do baar likhe sequence me dhundhna, jisse turn 0 dobara gina jaata hai.

**Sab me jodi gayi ek value differences dekhne par gayab ho jaati hai.**
