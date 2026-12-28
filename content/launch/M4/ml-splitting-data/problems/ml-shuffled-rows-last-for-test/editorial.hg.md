## Samasya

**Rows ko diye hue mile kram mein lagao aur aakhri hissa test pile ke roop mein kaat lo.**

```text
Input       Output
1           3 2
5 2 40      40 4
10 1        10 1
20 2        50 5
30 3        20 2
40 4        30 3
50 5
3 0 4 1 2
```

Mili hui list row 3 se shuru hoti hai aur rows 1 aur 2 par khatam; size 2 hai, isliye wahi aakhri do test pile hain.

## Samasya samjho

- `order[i]` batata hai ki jagah `i` par kaunsi row aati hai, ye nahi ki row `i` kahan jaati hai.
- Size round hota hai, theek aadha ho to upar, aur phir 1 aur `n - 1` ke beech rakha jaata hai.
- Dono piles mile hue kram mein hi rehti hain.

> **Note:** Test pile un rows jaisi honi chahiye jo model ko baad mein milengi. Ek hi colony wali pile model ko sirf us colony par parakhti hai.

## Hal tak pahuncho

### Example 1: chaar dukaanein

Rows 0 se 3 hain P, Q, R, S, order 2, 3, 1, 0 hai aur percent 30. Mili hui list R, S, Q, P hai. 4 ka 30 percent 1.2 hai, isliye size 1. Train R, S, Q hai aur test P.

**Kyun ye example?** Yahan order apna hi ulta nahi hai: galat taraf se padhne par S, R, P, Q milta.

### Brute force

Jagahon par chalo aur ek ek row sahi list mein copy karo. Steps utne hi hain, par har step dheema Python kaam hai, 20,000 rows aur 6 columns par 120,000 copies.

### Optimal

Row numbers ke poore array se indexing, `rows[order]`, mile hue kram mein naya array deti hai, isliye input chhua nahi jaata. Size `(n * percent + 50) // 100` poore numbers mein round hota hai, float ki galti nahi aati. Use seema mein rakhne ke baad `n - size` par ek cut dono piles bana deta hai.

## Code likho

Input padho, `split_rows` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · d) hai aur extra space O(n · d) hai.

Aam galti: Size ke liye Python ka `round` lagana. Wo 2.5 ko 2 karta hai, yaani even padosi, jabki is office ko 3 chahiye.

**Pehle milao, ek baar kaato, aur har row ko ek hi pile mein jaane do.**
