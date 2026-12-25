## Samasya

**Wo stretches gino jisme har code utni baar diya gaya jitni baar order hua.**

```text
Input     Output
4         3
5 8 9 9
8 5 9 2
```

Sample 1 me pehli do entries codes 5 aur 8 ko aapas me badalti hain, to wo clean hain. Entry 3 akeli match karti hai. Entries 1..3 bhi clean hain. Entry 4 me 9 order hua aur 2 diya gaya, jiski bharpai kabhi nahi hoti, to jawab 3 hai.

## Samasya samjho

- Dono lists poore stretch ke roop me compare hoti hain, ek-ek entry nahi.
- Har code kitni baar aaya ye matter karta hai, kram nahi.
- Jawab karib 1.8 billion tak ja sakta hai, to 64-bit total safe hai.

> **Note:** Even-odd dekhna kaafi nahi: ek dawai ki do extra bottles bhi galti hai.

## Hal tak pahuncho

### Example 1: do entries ke beech adla-badli

Ordered 4, 6 aur given 6, 4 lo. Ek entry ke baad code 6 ek upar aur code 4 ek neeche hai. Do entries ke baad sab phir zero hai, jaisa shuru se pehle tha. To 1 clean stretch hai.

**Kyun ye example?** Koi akeli entry clean nahi hai, to sirf do palon ki tulna hi ise dhoondhti hai.

### Brute force

Har left end se right ki taraf badho aur har code ka farak update karo. 60000 entries par karib 1.8 billion updates lagte hain.

### Optimal

i entries ke baad ki state ko saare codes ka farak maano. Stretch tabhi clean hai jab uske pehle ki state uske baad ki state ke barabar ho. Poori state rakhna mehenga hai. Isliye har code ko random jaisa 64-bit weight do aur ek number rakho: diye code ka weight jodo, order wale ka ghatao. Barabar states barabar number deti hain, aur alag states lagbhag kabhi nahi. Barabar pairs gino, shuruaat ko bhi.

## Code likho

Input padho, `matchingStretches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:counter-stretches-with-same-me-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: XOR use karna, jo do ka farak nahi dekh sakta.

**Ek multiset ko ek random sum me samet sakte ho.**
