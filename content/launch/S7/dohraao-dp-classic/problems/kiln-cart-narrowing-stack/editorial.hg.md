## Samasya

**Sabse mehnga dher banao jo upar jaate hue kabhi chauda na ho aur W se bhaari na ho.**

```text
Input    Output
5 10     24
9 4 10
5 3 8
7 4 9
6 3 7
5 2 5
```

Chaudai 9, 7 aur 5 sahi dher banate hain jiska wazan 10 aur daam 24 hai.

## Samasya samjho

- Bartan sirf line ke kram me liye jaate hain.
- Bartan usi par jaata hai jo usse kam chauda na ho.
- Total wazan `W` tak.

> **Note:** Chaudai ka niyam aur wazan ki limit dono saath chalte hain.

## Hal tak pahuncho

### Example 1: lalchane wala pehla bartan

W = 6 aur bartan (5, 3, 4), (9, 3, 6), (7, 3, 6) lo. 5 chaudai wale se shuru karna baaki dono ko rok deta hai. Use chhodne par chaudai 9 aur 7, wazan 6, daam 12.

**Kyun ye example?** Pehla bartan behtar dher bigaad sakta hai.

### Brute force

Bartanon ka har group try karo. 200 bartanon par 2^200 groups hain.

### Optimal

Agla bartan judega ya nahi ye sirf top ki chaudai aur use hue wazan par nirbhar hai. `best[i][c]` maano bartan i top par aur wazan theek c wale dher ka best daam. Ye ya to akela bartan i hai, ya pehle wale j ke liye jahan `d[j] >= d[i]` ho, `best[j][c - w[i]] + p[i]`. Jawab sabse badi entry hai. Kaam n guna n guna W ka aadha, kuch million steps.

## Code likho

Input padho, `richestStack` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:kiln-cart-narrowing-stack-run]]

Time complexity O(n^2 · W) hai aur extra space O(n · W) hai.

Aam galti: saadhi knapsack chala dena aur kram aur chaudai bhool jaana.

**Agla chunaav aakhri item par nirbhar ho to aakhri item state me rakho.**
