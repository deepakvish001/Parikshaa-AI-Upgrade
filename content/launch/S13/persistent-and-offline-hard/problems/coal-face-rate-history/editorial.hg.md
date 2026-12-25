## Samasya

**Hours `a..b` me sections `l..r` ke rates ka sum nikaalo, jabki commands rates badalti rehti hain.**

```text
Input     Output
6 4 3     53
2 5 3     10
4 6 1     7
1 2 5
3 4 2
1 6 1 4
3 5 2 3
4 4 1 4
```

Sawaal 2 hours 2 aur 3 me sections 3 se 5 dekhta hai. Dono hours me unke rates 3, 1, 1 hain, to jawab 10 hai.

## Samasya samjho

- Command `i` hour `i` se ginti hai, wo hour bhi shaamil hai.
- Command rate ko replace karti hai, usme jodti nahi.
- Jawab 2.5 · 10^12 tak ho sakta hai, isliye 64-bit numbers lo.

> **Note:** Sawaal kaam ke baad aate hain, isliye hum unka jawab kisi bhi order me de sakte hain.

## Hal tak pahuncho

### Example 1: ek section, do rates

Ek section ko hour 2 par rate 6 aur hour 5 par rate 1 milta hai. Hour 2 ke baad hour `T` tak uska koyla `6T - 6` hai. Hour 5 par change -5 hai, to hum `-5T + 20` jodte hain aur `T + 14` milta hai. Hour 7 tak ye 21 = 6 + 6 + 6 + 1 + 1 + 1 hai.

**Kyun ye example?** Ek change ka matlab line `A · T + C` me ek hi addition hai, rate chahe kitni der rahe.

### Brute force

Har hour sections ko repaint karo aur ranges ka sum lo. Isme 10^12 se kahin zyada steps lagte hain.

### Optimal

Face ko barabar rate wale pieces me rakho. Command zyada se zyada do pieces kaatti hai aur phir apne andar ke pieces hata deti hai. Har hataya piece ek hi baar bana tha, to saari commands milkar sirf `O(t)` pieces hataati hain. Hour `i` par change `d` wale piece ke liye uski range par `A` me `d` aur `C` me `-d · (i - 1)` jodo. Range addition wale Fenwick trees ye kar dete hain. Sawaal ko `b` tak ka total minus `a - 1` tak ka total banao, aur har hissa tab padho jab sweep us hour par ho.

## Code likho

Input padho, `coalDug` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:coal-face-rate-history-run]]

Time complexity O((t + q) log n) hai aur extra space O(n + t + q) hai.

Aam galti: jab command aakhri piece ke andar khatm ho tab bhi poora piece paint kar dena.

**"In saare hours me" ko time ki ek line se badlo, aur line tabhi badlo jab kuch badle.**
