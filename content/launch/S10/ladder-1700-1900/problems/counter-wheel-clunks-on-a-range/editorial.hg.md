## Samasya

**`[L, R]` ki wo readings gino jinme `K` jodne par theek `c` carry aate hain.**

```text
Input         Output
1             280
13 420 70 1
```

`K = 70` ke aakhri sthaan par `0` hai, to pahiya 0 kabhi carry nahi deta. Pahiya 1 tab carry deta hai jab tens digit kam se kam 3 ho, aur ye 400 se neeche har 100 me 70 readings me hota hai.

## Samasya samjho

- Ek khat matlab `x + K` ke jod ka ek carry, kisi bhi pahiye par.
- Ek carry agle pahiye par doosra carry bana sakta hai, jaise `95 + 5`.
- `L`, `R` aur `K` `10^18` tak jaate hain, to readings ek ek karke nahi dekh sakte.

> **Note:** Limit ke digits se upar ke pahiyon par `0` hai, lekin `K` ke digits wahan ho sakte hain, aur carry uske nines me se bhaag sakta hai.

## Hal tak pahuncho

### Example 1: sirf do pahiye

Limit 23 aur `K = 8` lo, aur ek carry wali readings poochho. Pahiya 0 tab carry deta hai jab `x` ka digit kam se kam 2 ho. Phir pahiya 1 par tens digit me 1 judta hai, jo 10 tak nahi pahunchta. To 23 tak ki wo readings gino jinka aakhri digit 2 se 9 hai: 2 se 9, 12 se 19, aur 22, 23. Ye 18 hain.

**Kyun ye example?** Limit ka aakhri digit 3 hai, to aakhri pahiya kabhi limit ke digit se upar hota hai, aur tens digit tay karta hai ki isse fark padta hai ya nahi.

### Brute force

Range ki har reading me `K` jodo aur carry gino. `10^18` readings wali range par ye kabhi khatam nahi hoga.

### Optimal

`f(N)` ko `0..N` ki ginti maano; jawab `f(R) − f(L − 1)` hai. `x` ke digits right se chuno, kyunki carry right se left jaata hai. State me carry, ab tak ke carry ki ginti, aur ek flag rakho: kya `x` ka neeche ka hissa `N` ke neeche ke hisse se bada hai? `N` ke digit se bada digit flag lagata hai, chhota hataata hai, aur barabar digit purana rakhta hai. Ant me flag band aur `c` carry wali states jodo. Zyada se zyada 19 pahiye, 80 states aur 10 digits hain, to har sawaal bahut tez hai.

## Code likho

Input padho, `countReadings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:counter-wheel-clunks-on-a-rang-run]]

Time complexity O(q · 19 · 19 · 10) hai aur extra space O(19) hai.

Aam galti: left se chalna aur ye bhool jaana ki us sthaan ka carry abhi pata hi nahi hai.

**Jab shart carry par tiki ho, to digit DP neeche se chalao aur "limit se bada" wala flag rakho.**
