## Samasya

**Har office ke liye wo doosre office gino jinki doori dono ki range ke andar hai.**

```text
Input       Output
4           3 2 3 2
10 3 8 20
1 2 2
2 3 2
3 4 5
```

Chaar office ki line me chhe pairs hain. Sirf pair 2 aur 4 fail hota hai, kyunki doori 7 office 2 ki range 3 se zyada hai.

## Samasya samjho

- Range ek office ki hoti hai, aur pair ko dono ranges chahiye.
- Jawab har office ka ek number hai, poora total nahi.
- Doori 2.5·10^10 tak jaati hai, isliye 64-bit values chahiye.

> **Note:** Barabar kaafi hai: theek `r` doori ginti me aati hai.

## Hal tak pahuncho

### Example 1: teen haathon wala star

Office 1 beech me ho, offices 2, 3, 4 us se 2, 3, 4 door, aur sabki range 5 ho. Beech se office 2 ke paas jagah 5 − 2 = 3 hai. Wo office 3 ko leta hai (doori 3 ≤ 3, aur 3 ki jagah 2 ≥ 2), to 2 aur 3 partner hain. Office 4 beech se 4 door hai, jagah 3 se zyada, to pair 2 aur 4 nahi.

**Kyun ye example?** Isse dikhta hai ki raaste par ek test do tests me kaise toot-ta hai, har office ke liye ek.

### Brute force

Har office se poora tree ghoomna O(n^2) hai, 25000 office par 625 million visits.

### Optimal

Tree ka centroid lo. Alag subtrees wale do offices ki doori du + dv hai, to dono limits `dv ≤ r_u − du` aur `du ≤ r_v − dv` ban jaati hain. Offices ko dv se aur jagah r − d se sort karo. Jagah ko badhte kram me sweep karo, jis v ka dv kaafi chhota ho uski jagah Fenwick tree me daalo, aur kam se kam du wali jagah gino. Ye poore hisse par karke jodo, phir har subtree par alag karke ghatao: wo pairs centroid se hokar nahi jaate. Centroid hatao aur chhote hisson me dohrao. Har office O(log n) hisson me aata hai.

## Code likho

Input padho, `mailPartners` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:post-offices-within-each-other-run]]

Time complexity O(n log^2 n) hai aur extra space O(n) hai.

Aam galti: subtrees ghatana bhoolna, ya office ko apna hi partner gin lena. Centroid ko ek aur chhota group maanne se self pair hat jaata hai.

**Tree ke raaste wali limit centroid par aksar do ek-tarfa limits ban jaati hai.**
