## Samasya

**Matches ke wo pairs gino jinme pehle ka score baad wale se theek `k` upar ho.**

```text
Input          Output
6 3            5
10 7 9 7 4 6
```

k = 3 par score 10 dono baad wale 7 ke saath, har 7 baad wale 4 ke saath, aur 9, 6 ke saath pair banata hai. Kul 5 pairs.

## Samasya samjho

- Kram matter karta hai: bada score pehle aana chahiye.
- Alag matches ke barabar scores alag alag gine jaate hain.
- `k = 0` par koi bhi do barabar scores ek pair hain.

> **Note:** `k` ka badhna drop nahi hai, isliye wo kabhi nahi gina jaata.

## Hal tak pahuncho

### Example 1: chhote antar ke saath dohraaye scores

k = 2 aur scores 6, 6, 4 lo. Pehle 6 ko kuch nahi milta. Doosra 6, 8 dhoondta hai aur kuch nahi milta. 4, 6 dhoondta hai aur do milte hain. Jawab 2.

**Kyun ye example?** Dono pehle wale barabar scores gine jaane chahiye, isliye set kaafi nahi, ginti chahiye.

### Brute force

Har `i < j` pair try karo. n = 80000 par ye karib 3.2 billion pairs hain, bahut slow.

### Optimal

`j` ko fix socho. Partner `score[j] + k` hona chahiye aur `j` se pehle. Isliye left se right chalo aur dekhe hue scores ki ginti ka map rakho. Pehle `score[j] + k` ki ginti jawab me jodo, phir `score[j]` ki ginti badhao. Har match par ek lookup aur ek update. Jawab karib 3·10^9 ho sakta hai, isliye total 64-bit rakho.

## Code likho

Input padho, `countDrops` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:basketball-scores-drop-pairs-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: dhoondne se pehle score record karna. Tab `k = 0` par har match khud se pair banata hai.

**Kram wale pairs me pehle beete hue ko dekho, phir abhi wale ko jodo.**
