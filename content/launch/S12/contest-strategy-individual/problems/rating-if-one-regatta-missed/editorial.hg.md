## Samasya

**Har regatta ke liye batao ki sirf wahi chhootne par final rating kya hoti.**

```text
Input                     Output
5 1600                    1519 1604 1435 1735 1535
2000 1200 2400 800 1600
```

Paanchon number ek regatta ke bina dobara chalaya gaya season hain.

## Samasya samjho

- Rounding har regatta ke baad hoti hai.
- Har jawab theek ek regatta chhodta hai.
- Har duniya me performances same hain.

> **Note:** Ek hi waqt par same rating wali do duniyaayein hamesha barabar rehti hain.

## Hal tak pahuncho

### Example 1: milne wali do duniyaayein

r = 10 aur r = 11, performance 2 lo. Dono 8 ban jaati hain, kyunki 32 / 4 = 8 aur 35 / 4 neeche round hokar 8. Uske baad wo kabhi alag nahi hoti.

**Kyun ye example?** Aisi duniyaon ko jodna hi kaam chhota karta hai.

### Brute force

Har chhooti regatta ke liye season dobara chalao: n = 100000 par 10 billion updates.

### Optimal

Regattas par ek baar chalo. Asli rating aur shuru ho chuki duniyaon ki har alag rating ki ek entry rakho. Regatta i par har entry update karo, barabar hone wali ko union-find se jodo, phir i chhodne wali duniya jodo, jiske paas pehle wali asli rating hai. Fark har baar karib teen chauthai ho jaata hai, to kuch darjan ratings hi alag rehti hain. Aakhir me har duniya apne group ki value padhti hai.

## Code likho

Input padho, `ratingsWithoutOne` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:rating-if-one-regatta-missed-run]]

Time complexity O(n · w), w is a few dozen distinct ratings hai aur extra space O(n + 4000) hai.

Aam galti: fractions ya lost points ka formula lagana; rounding aise shortcuts galat karti hai. Ye maanna bhi galat hai ki fark hamesha mit jaata hai: kuch points ka gap reh sakta hai.

**Jab update fark ghataye, to barabar states ko jod do.**
