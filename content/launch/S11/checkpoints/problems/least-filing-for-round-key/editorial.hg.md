## Samasya

**Chaabi ke saare turns me sabse kam ghisai, us wala pehla turn aur aise turns ki ginti batao.**

```text
Input   Output
3       0 1 1
3 1 2
1 2 3
```

Turn 1 daant 1, 2, 3 ko holes 1, 2, 3 par rakhta hai, to kuch nahi ghista.

## Samasya samjho

- Sirf daant ka hole se upar wala hissa kaam deta hai.
- Ek hole ki bachi jagah doosre daant ke kaam nahi aati.
- Turn circle me ghoom kar wrap karta hai.

> **Note:** Ek pair ki cost product nahi hai, to convolution se ginne se pehle use badalna padta hai.

## Hal tak pahuncho

### Example 1: ek daant aur ek hole

Height 5 ka daant limit 2 wale hole par 3 kaam leta hai. Levels 3, 4 aur 5 dekho: har ek par daant level tak pahunchta hai aur hole usse neeche hai. Theek 3 levels.

**Kyun ye example?** Isse dikhta hai ki heights ka fark levels ki ginti kaise banta hai.

### Brute force

Har turn ke liye har daant ki ghisai jodo, limits par 3.6 billion steps.

### Optimal

`max(0, a - b)` un levels `v` (1 se 8) ki ginti hai jahan `a ≥ v` aur `b < v`. Ek level ke liye daanton ki 0/1 list aur holes ki 0/1 list banao. Holes ko ulta karne se "har turn ke matching pairs gino" ek polynomial product ban jaata hai. Aathon products jodo, phir result ke do hisse jodo, kyunki turn wrap karta hai: turn `r` position `n - 1 + r` aur position `r - 1` ka jod hai. Aakhir me n values me minimum dhoondo.

## Code likho

Input padho, `bestTurn` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:least-filing-for-round-key-run]]

Time complexity O(8 · n log n) hai aur extra space O(n) hai.

Aam galti: product ka wrap wala hissa bhool jaana, jisse ghoomne wale saare pairs chhoot jaate hain.

**Chhoti values ho to non-linear cost ko kuch 0/1 convolutions me toda ja sakta hai.**
