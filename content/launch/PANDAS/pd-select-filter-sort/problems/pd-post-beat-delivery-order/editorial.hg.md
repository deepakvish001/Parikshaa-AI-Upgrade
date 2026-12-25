## Samasya

**Parcels kis order mein jaayenge, pehle beat se aur phir wazan se?**

```text
Input      Output
1          12 11 13
3
11 4 500
12 2 100
13 9 300
```

Sample 1 mein har beat mein ek hi parcel hai, isliye sirf beat number dekhne hain: 2, phir 4, phir 9.

## Samasya samjho

- Chhota beat hamesha pehle aata hai, parcel halka ho ya bhaari.
- Sirf ek hi beat ke andar wazan dekha jaata hai, aur wahan bhaari pehle.

> **Note:** dono keys ulti directions mein chalti hain.

## Hal tak pahuncho

### Example 1: do beats, chaar parcels

Parcels lo A (beat 2, 50 g), B (beat 1, 30 g), C (beat 2, 90 g) aur D (beat 1, 70 g). Beat se B aur D, A aur C se pehle aate hain. Beat 1 ke andar bhaari D, B se pehle. Beat 2 ke andar bhaari C, A se pehle. Order hai D, B, C, A.

**Kyun ye example?** sabse bhaari parcel C pehle nahi aata, kyunki uska beat bada hai.

### Brute force

Parcels ko list mein rakho aur baar baar wo dhoondo jo agla aana chahiye. Ye lagbhag n guna n steps hain, thode parcels ke liye theek aur hazaaron ke liye bekaar.

### Optimal

`sort_values` method column naamon ki list leta hai. Wo pehle column se order karta hai aur agla sirf wahan dekhta hai jahan pehla barabar ho. `ascending` bhi utni hi lambi list do: `beat` ke liye `True`, `grams` ke liye `False`. Method nayi table return karta hai, to wahi result return karo.

## Code likho

Input padho, `loading_order` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: dono columns ke liye ek hi direction dena, ya wazan ko beat se pehle likhna. Ek aur galti hai `sort_values` call karke purani table return karna.

**Column list ka order hi importance ka order hai.**
