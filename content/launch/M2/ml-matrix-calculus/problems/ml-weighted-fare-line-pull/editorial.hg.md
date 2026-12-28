## Samasya

**Fare rule ka loss nikalo, aur ye bhi ki wo har daam aur fixed hisse ke saath kaise badalta hai, jab rides ka bharosa alag alag ho.**

```text
Input       Output
1           375.000000000 -35.000000000 -55.000000000
3 1 2 0.5   100.000000000 10.000000000 10.000000000
1 30 1
2 50 3
3 40 0
10 10
0 50
```

Bharose wali dono rides ka guess kam hai, isliye dono derivatives negative hain: `w` ya `b` badhane se loss ghatega.

## Samasya samjho

- Bharose apne sum se divide hote hain, yahan 4 se, 3 rides se nahi.
- Jis ride ka bharosa 0 hai wo kuch nahi badalti, fare chahe jo ho.
- Penalty `b` ko kabhi nahi chhooti.

> **Note:** Agar `b` par bhi penalty hoti, to har fare 10 rupaye badhane se per kilometre ka daam badal jaata, jiska koi matlab nahi.

## Hal tak pahuncho

### Example 1: do rides, ek number

Rides x = 1, 3, fares 5, 5, bharose 1, 1, w = 2, b = 1, penalty 0. Guesses 3 aur 7 hain, misses -2 aur 2. Loss 4 hai. `b` ke liye misses cancel hote hain: 0. `w` ke liye: 2·(-2·1 + 2·3) / 2 = 4.

**Kyun ye example?** `b` par pull 0 ho sakta hai jabki line abhi bhi galat hai: `w` ka pull dekhta hai ki har miss kahan baitha hai.

### Brute force

Har number ko thoda hilao aur loss phir se nikalo. Ye har guess par loss ke `d + 1` extra pairs hain, aur 1000 guesses ke liye 4500 rides par loops bahut dheeme hain.

### Optimal

Misses ek baar nikalo. Bahar ka square 2 times miss deta hai, andar se `b` ke liye 1 aur $w_k$ ke liye $x_{ik}$ aata hai. Isliye bharose ko miss se multiply karo, `b` ke liye use jodo, aur `w` ke liye `X` ke columns ke saath product lo. Ant mein $2 \lambda w$ jodo.

## Code likho

Input padho, `loss_and_pull` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q n d) hai aur extra space O(n) hai.

Aam galti: `y` ko jaisa aaya waisa hi ghatana. Shape `(n,)` minus shape `(n, 1)` se n by n misses ki table banti hai, har guess har fare ke saamne, aur NumPy wahan koi error nahi deta.

**Pehle misses ki shape dekho, phir loss ka har hissa sirf unhi numbers ko do jo uske andar hain.**
