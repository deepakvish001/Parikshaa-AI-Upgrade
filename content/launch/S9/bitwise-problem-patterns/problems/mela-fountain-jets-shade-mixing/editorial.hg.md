## Samasya

**`a[i] ^= a[i - s]` ko saare `i` par ek saath `t` baar chalane ke baad saare shades batao.**

```text
Input        Output
5 1 3        1 3 7 15 30
1 2 4 8 16
```

Sample 1 me reach 1 hai aur `t = 3` binary me `11` hai. 1 second ki chhalang `1 3 6 12 24` deti hai. 2 second ki chhalang, reach 2 ke saath, `1 3 7 15 30` deti hai.

## Samasya samjho

- Saare jets second se pehle wale shades use karte hain.
- Jets `1` se `s` tak kabhi nahi badalte.
- `t`, `n` se bahut bada ho sakta hai.

> **Note:** Chhalangein kisi bhi kram me lag sakti hain.

## Hal tak pahuncho

### Example 1: do seconds haath se

`s = 1` ke saath 6, 1, 4 lo. Ek second baad: 6, 7, 5. Do ke baad: 6, 1, 2. Shuruaat se milao: jet 3 ab `4 ^ 6 = 2` hai, yaani jet 3 ka shuruaati shade XOR jet 1 ka. Jet 2 wala shade kat gaya.

**Kyun ye example?** Isme wo cancel hona dikhta hai jisse chhalangein chalti hain.

### Brute force

Har second chalao aur dohraayi picture dhoondo. `n = 70000` aur `s = 1` par period 131072 seconds hai, jise chalana bahut lamba hai.

### Optimal

Do seconds baad jet `i` me `a[i] ^ a[i-s] ^ a[i-s] ^ a[i-2s]` hai, yaani `a[i] ^ a[i-2s]`. To do seconds wahi niyam hai reach `2s` ke saath. Ise dohraane par `2^j` seconds reach `2^j·s` wala niyam hai. `t` ko binary me likho aur har set bit ki ek chhalang lagao, daayein se baayein update karte hue. Reach `n` ya zyada hote hi kuch nahi badal sakta, to zyada se zyada 17 chhalangein lagti hain.

## Code likho

Input padho, `finalShades` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:mela-fountain-jets-shade-mixin-run]]

Time complexity O(n·log n) hai aur extra space O(n) hai.

Aam galti: baayein se daayein update karna. Tab jet aise padosi ko padhta hai jo badal chuka hai.

**Jo niyam apna beech wala term khud kaat de, us par do ki powers me kood sakte ho.**
