## Samasya

**Drillings raaste ke bagal ki caves me dhool daalti hain; diye gaye raaste ki dhool batao.**

```text
Input         Output
7 6           7
1 2 2 3 4 1   10
1 5 7 2       5
1 3 5 5
2 6 7
1 6 6 3
2 6 7
2 2 2
```

Cave 4 ko pehli drilling se 2 aur teesri se 3 milta hai, aur cave 2 ko doosri se 5. Raasta 6 se 7 me dono hain, to wo 7 se 10 ho jaata hai.

## Samasya samjho

- Drill ki gayi cave ko apni drilling se kuch nahi milta.
- Raaste ke bagal ki caves uski caves ke doosre children hain, aur sabse upar wali cave ke upar ki cave.
- Ek sawaal ek saath kai purani side caves se guzar sakta hai.

> **Note:** Ek raaste ki hazaaron side caves ho sakti hain, to unhe ek ek karke nahi chhoo sakte.

## Hal tak pahuncho

### Example 1: chhoti mine, ek drilling

Caves 1, 2, 3, 4 lo, jahan 2, cave 1 ke neeche hai aur 3, 4, cave 2 ke neeche. 3 se 3 tak x = 6 se drill karo. Tab S cave 3 par 6 aur baaki par 0 hai. Cave 2 raaste ke upar hai aur use 6 milta hai. Caves 1 aur 4 ko 0. Cave 4 tak ka sum 6 hai, cave 3 tak bhi 6.

**Kyun ye example?** Raaste ke upar wali cave akeli hai jo kisi drilled cave ki child nahi hai, isliye use apna correction chahiye.

### Brute force

Raasta mark karo aur uske saare neighbours dekho. Line me 40000 caves aur 40000 lines ho to ye ek billion se zyada steps hain.

### Optimal

Maano `S(w)` cave `w` se guzarti drillings ka total `x` hai. `S(above w) - S(w)` do caves chhodkar sabke liye sahi hai: raaste ki sabse upar wali cave ko `+x` chahiye, aur uske upar wali ko bhi `+x`. Cave 1 se `w` tak jodo: terms cancel hote hain, aur `-S(w)` raaste ke corrections ke saath bachta hai. `S(w)` `w` ke neeche wale hisse ka sum hai: dono ends par `+x`, sabse upar wali cave par `-x` aur uske upar `-x`. Kisi cave ka correction uske poore hisse ke liye ginta hai. To walk order par do Fenwick trees kaafi hain, aur ek raasta aise do sums minus do hai.

## Code likho

Input padho, `dustOnRoute` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:dust-beside-the-drilled-route-run]]

Time complexity 1.5 hai aur extra space O(n) hai.

Aam galti: raaste ke upar wali cave ko bhool jaana jab wo cave 1 ho.

**Bhaari structure banane se pehle node ki value ko difference ki tarah likho aur dekho ki path sum cancel hota hai ya nahi.**
