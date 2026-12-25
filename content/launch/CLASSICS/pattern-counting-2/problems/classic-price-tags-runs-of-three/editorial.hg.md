## Samasya

**Batao ki kya saare tokens consecutive numbers ki rows me aa sakte hain, har row me kam se kam 3 tokens.**

```text
Input             Output
8                 YES
1 2 3 3 4 4 5 5
```

Token 1 row 1, 2, 3 kholta hai. Bacha hua 3 row 3, 4, 5 kholta hai. Bacha hua 4 aur phir ek 5 pehli row ko badhate hain.

## Samasya samjho

- Row har step par theek 1 badhti hai.
- Barabar numbers alag rows me jaane chahiye.
- 1 ya 2 tokens ki row allowed nahi.

> **Note:** List sorted hai, to kisi number par pahunchne tak saare chhote numbers rakhe ja chuke hote hain.

## Hal tak pahuncho

### Example 1: ek lambi row ke saath ek chhoti row

2, 3, 4, 5, 6, 6, 7, 8 lo. Token 2 se 2, 3, 4 khulti hai. Phir 5 use badhata hai aur wo 6 ka wait karti hai. Pehla 6 use phir badhata hai. Doosre 6 ko koi wait karti row nahi milti, to wo 6, 7, 8 kholta hai. Saare tokens lag gaye.

**Kyun ye example?** Agar 5 pehle row 5, 6, 7 khol deta, to doosra 6 aur 8 akele reh jaate. Isliye badhana pehle aana chahiye.

### Brute force

Har token ke liye har wo row try karo jisme wo ja sakta hai, aur ek nayi row bhi. Tareeke exponential badhte hain, to ye sirf karib 15 tokens par chalta hai.

### Optimal

Chhote se bade chalo. Agar koi row `x` ka wait kar rahi hai, to ye `x` use do: wo row pehle se kaafi lambi hai, isliye koi nuksaan nahi. Warna `x` sirf nayi row ka pehla token ho sakta hai, jise abhi `x+1` aur `x+2` chahiye. Wo free nahi hain to koi split nahi. Ginti ke do arrays kaafi hain.

## Code likho

Input padho, `canSplit` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-price-tags-runs-of-thr-run]]

Time complexity O(n + V), V is the largest number hai aur extra space O(V) hai.

Aam galti: jab bhi teen numbers milein, nayi row shuru kar dena. Wo doosri row ke zaroori numbers cheen sakta hai.

**Nayi row se pehle purani row badhao, aur shuru tabhi karo jab teeno haath me hon.**
