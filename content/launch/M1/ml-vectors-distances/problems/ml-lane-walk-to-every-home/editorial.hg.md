## Samasya

**Ek shop se table ke har ghar tak galiyon se chalne wali walk ki lambai nikaalo.**

```text
Input         Output
2             7.000000 1.000000 3.000000
3 2           6.000000
1.0 1.0
4.0 5.0
0.0 1.0
1.0 -2.0
1 3
0.0 0.0 2.0
3.0 1.0 0.0
```

Pehla ghar 3 metre east aur 4 metre north hai, aur shortcut mana hai, isliye walk 7 hai.

## Samasya samjho

- Ek row ek ghar hai, ek column ek direction hai.
- Jawab mein utne hi numbers hain jitni rows hain.
- West ka kadam utna hi lamba hai jitna east ka.

> **Note:** Bina loop ke table ki har row se ek list ghatane ko broadcasting kehte hain. Ye yahan chalta hai kyunki shop aur row ki lambai barabar hai.

## Hal tak pahuncho

### Example 1: 2, 2 par bani shop se do ghar

Ghar 5, 1 aur 0, 2. Farq 3, -1 aur -2, 0 hain. Size 3, 1 aur 2, 0 hain. Har row mein jodne par 4 aur 2 milte hain.

**Kyun ye example?** Columns mein neeche jodne par 5 aur 1 aate: phir se do numbers, par dono galat.

### Brute force

Do loops lagao, ek gharon par aur ek directions par. Python mein `n · d` chhote steps hain, yahan lagbhag 60,000, aur asli map par ye dheema ho jaata hai.

### Optimal

Poori table se shop ghatao, size lo, aur har row mein jodo. Steps utne hi hain, par NumPy unhe compiled code mein karta hai.

## Code likho

Input padho, `lane_walks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · d) hai aur extra space O(n · d) hai.

Aam galti: Galat axis par jodna. Jab ghar aur directions barabar hon to shape sahi lagti hai, isliye aisi table se jaancho jo square na ho.

**Pucho ki kaunsi axis gaayab honi chahiye, aur usi par jodo.**
