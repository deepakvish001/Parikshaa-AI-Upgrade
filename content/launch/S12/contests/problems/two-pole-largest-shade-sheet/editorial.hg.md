## Samasya

**Do poles par `(h[i] + h[j]) * (x[j] - x[i])` ki sabse badi value nikaalo.**

```text
Input       Output
5           48
1 3 4 8 9
2 5 1 4 3
```

Doosre pole ki height 5 hai aur aakhri ki 3, aur unke beech 6 kadam hain, to value 48 hai. Koi aur pair yahan tak nahi pahunchta.

## Samasya samjho

- `x` strictly increasing hai, to chaadar ki chaudai kabhi zero nahi hoti.
- Value area ka double hai, isliye hamesha poora number hoti hai.
- Ye 2 * 10^18 tak ja sakti hai, jiske liye 64-bit type chahiye.

> **Note:** Chaadar aise poles ke paas se ja sakti hai jo dono ends se oonche hon. Sirf chune hue do poles maayne rakhte hain.

## Hal tak pahuncho

### Example 1: har taraf ke records

Distances 0, 4, 5 aur heights 6, 2, 7 lo. Left records pehla aur teesra pole hain. Right record sirf teesra pole hai. Jawab (6 + 7) * 5 = 65 hai.

**Kyun ye example?** Isse dikhta hai ki beech wala chhota pole kabhi end nahi banta.

### Brute force

Har pair try karo. 40000 poles par ye 8 * 10^8 pairs hain, bahut slow.

### Optimal

Agar pole `i` se pehle koi utna hi ooncha ya ooncha pole hai, to left end ke roop me wo `i` se behtar hai: wo door bhi hai aur chhota bhi nahi. Isliye left ends strict prefix maxima hain, aur right ends strict suffix maxima. Ab left ends `a < b` aur right ends `c < d` lo. `c` se `d` par jaane ka fayda `a` se zyada `b` ko hota hai, kyunki `h[b] > h[a]`, `h[d] < h[c]` aur `x[b] > x[a]`. To left end right khiske to best partner bhi sirf right khisakta hai. Beech wale left end ke liye uski partner range scan karo, phir dono halves par chune hue partner par range kaat kar recurse karo. Recursion ki har depth O(n) partners scan karti hai.

## Code likho

Input padho, `bestSheet` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-pole-largest-shade-sheet-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: water container problem ki tarah do pointers me chhote wale ko khiskana. Yahan value dono heights leti hai, to wo niyam jawab kho deta hai.

**Pehle dominated ends hatao, phir aisa best partner dhoondho jo sirf ek taraf khisakta hai.**
