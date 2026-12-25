## Samasya

**Players ko har din usi chart par aise bithao ki har junior har senior se theek ek baar mile.**

```text
Input   Output
3       1 1 2 2
1 2     2 3 3 1
2 3     3 2 1 3
3 4
```

Din 1 par jodiyan (1, 1), (2, 1) aur (2, 2) hain. Har agla din juniors me 1 jodta hai aur seniors me se 1 ghatata hai, 3 ke circle par. Nau jodiyan sab alag hain.

## Samasya samjho

- Har din `m` games deta hai, aur `m * m` jodiyan hain, isliye koi jodi dohra nahi sakti.
- Seat `1` par junior hai, aur har line group badalti hai, isliye har seat ka group tay hai.

> **Note:** Sirf chart ka aakaar maayne rakhta hai. Row ki seats dhoondhna aasaan hai: wo jin par do ya zyada lines hain.

## Hal tak pahuncho

### Example 1: din 1 par chhota chart

`m` = 2 aur lines 1-3 aur 3-2 lo. Seat 3 senior hai aur use 0 milta hai. Uski bahar wali seats 1 aur 2 ko junior numbers 0 aur 1 milte hain. Sums 0 aur 1 hain. Din 1 hai 1, 2, 1 aur din 2 hai 2, 1, 2.

**Kyun ye example?** Alag sums wali do lines se hi shift ka kaam dikh jaata hai.

### Brute force

Saare dinon par backtracking har taraf teen ya chaar players tak chalta hai, par bade camp me aakhri din lagbhag hamesha atak jaate hain.

### Optimal

Players ko 0 se number do. Har din har junior me 1 jodo aur har senior me se 1 ghatao, modulo `m`. Line ka sum wahi rehta hai, aur `m` din me wo us sum wali har jodi se ek baar milti hai. Isliye din 1 ko sirf `m` alag sums chahiye. Row par chalo, aur seat ki bahar wali seats agli row seat se pehle lo. Har seat ko apne group ka agla khaali number do. Tab har nayi line apne do numbers me se theek ek ko 1 badhati hai, isliye sums 0, 1, ..., `m - 1` hain.

## Code likho

Input padho, `campSheets` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:camp-wall-chart-every-pair-onc-run]]

Time complexity O(m²) hai aur extra space O(m²) hai.

Aam galti: agli row seat ko bahar wali seats se pehle number dena, jisse ek sum dohra jaata hai.

**Ek aisa din banao jiski lines ke sums alag hon, baaki kaam shift karta hai.**
