## Samasya

**Un ferries ki list do jo a se b ke kam se kam ek sabse kam rides wale route me lagti hain.**

```text
Input     Output
6 7 1 5   5
1 2       1 2 3 4 6
1 3
2 4
3 4
2 3
4 5
5 6
```

1 se 5 ki sabse kam rides 3 hain. Ferries 1, 2, 3, 4, 6 kisi 3 rides wale route par hain. Ferry 5, 2 aur 3 ko jodti hai jo dono island 1 se 1 ride door hain, aur ferry 7 mandir ke aage jaati hai.

## Samasya samjho

- Ferry dono direction me chalayi ja sakti hai.
- Ferry tab gini jaati hai jab koi ek shortest route use le.
- Ferry ka naam input me uski jagah hai.

> **Note:** Shortest route ke do islands me aisi ferry ho sakti hai jise koi shortest route nahi leta.

## Hal tak pahuncho

### Example 1: beech me danda wala diamond

Ferries 1-2, 1-3, 2-3, 2-4, 3-4 aur a = 1, b = 4 lo. Sabse kam rides 2 hain. 2-3 ke alawa sab ferries aise route par hain. 2-3 lene par 3 rides lagti.

**Kyun ye example?** Island 2 aur 3 dono shortest routes par hain, phir bhi unke beech ki ferry nahi.

### Brute force

Saari ferries baar baar padhkar ride ginti nikaalo, phir har ferry test karo. Lambi chain par billions steps.

### Optimal

D maano a se b ki rides. Ek queue search a se aur ek b se chalao. Ferry x-y shortest route par tabhi hai jab a se x ki rides, plus 1, plus y se b ki rides D ho, ya ulti taraf se. Har ferry ek baar test karo.

## Code likho

Input padho, `ferriesToPaint` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ferries-to-paint-on-shortest-r-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: ferry ko isliye paint karna ki uske dono islands shortest routes par hain.

**Poore edge ke liye pehle ki distance, 1, aur baad ki distance jodo.**
