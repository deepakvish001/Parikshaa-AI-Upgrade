## Samasya

**Har event ke baad kam se kam ek alert se covered towers ki total flights batao.**

```text
Input            Output
5 5              110
1 1 2 2          110
10 20 30 40 50   40
1 2              7
1 4              117
1 2
2 4 7
1 1
```

2 ka alert 2, 4 aur 5 ko cover karke total 110 deta hai, aur 4 par doosra alert kuch nahi badalta.

## Samasya samjho

- Alert poora subtree cover karta hai.
- Do baar cover hua tower bhi ek baar ginte hain.
- Alerts on rehte hue bhi loads badalte hain.

> **Note:** Har tower ke boss ka number chhota hai, to sizes aur positions do simple loops se nikal aate hain.

## Hal tak pahuncho

### Example 1: do nested alerts

Towers 1, 2, 3 chain me, 2, 3 aur 4 flights ke saath. 3 ka alert 4 deta hai. 2 ka alert 7 deta hai. 3 off karne par bhi 7, kyunki 2 use cover karta hai. 2 off karne par 0.

**Kyun ye example?** Isse dikhta hai ki off karna doosre alert ki covering ko mita nahi sakta.

### Brute force

Har event ke baad har tower dekho. 30000 towers aur 30000 events par 900000000 steps hote hain.

### Optimal

Towers ko aise number do ki har subtree ek block ho. In positions par segment tree rakho. Har node me: kitne alerts uski poori range cover karte hain, uski flights ka total aur covered total. Count positive ho to covered total wahi total hai, warna dono bachchon ka sum. Alert kuch nodes par 1 jodta ya ghatata hai, aur load change ek path update karta hai. Jawab root par hai.

## Code likho

Input padho, `alertedFlights` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:flights-under-storm-alert-in-t-run]]

Time complexity O((n + q) log n) hai aur extra space O(n) hai.

Aam galti: sirf haan ya na ka mark rakhna, jo bhool jaata hai ki kitne alerts cover karte hain.

**Kitni ranges node ko cover karti hain ye ginne se off karna safe ho jaata hai.**
