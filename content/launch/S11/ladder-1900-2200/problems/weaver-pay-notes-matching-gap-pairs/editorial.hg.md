## Samasya

**Har note ke baad wo pairs gino jinka wage difference theek `k` saabit ho chuka hai.**

```text
Input    Output
4 5 2    1
1 2 2    2
3 4 2    4
2 3 0    -1
1 3 5    4
4 1 -4
```

Pehle do notes do groups banate hain jinme ek ek matching pair hai. Teesra note bunkar 2 aur 3 ko barabar batakar unhe jodta hai, aur do naye cross pairs bante hain: kul 4.

## Samasya samjho

- Ek note ek difference fix karta hai; notes ki chain kai aur fix karti hai.
- Alag groups ke bunkaron ka difference known nahi hota.
- Jode ko ek baar gino, kisi bhi taraf se.

> **Note:** Contradiction tabhi ho sakta hai jab dono bunkar pehle se ek group me hon.

## Hal tak pahuncho

### Example 1: do chhote groups aur ek link

k = 1 lo. "2, 1 se 1 zyada" se 1 pair. "4, 3 se 1 zyada" se 2 pairs. Ab "3 aur 1 barabar": wages 0, 1, 0, 1. Matching pairs (1,2), (1,4), (3,2), (3,4) hain, to jawab 4.

**Kyun ye example?** Groups judne par dono taraf ke beech naye pairs bante hain, aksar ek note par ek se zyada.

### Brute force

Har note ke baad saare accepted notes dobara chalo aur har pair check karo. Limits par ye lagbhag 10^15 steps hai.

### Optimal

Har bunkar ko group aur us group me wage offset do. Note do groups jodta hai to ek poora group ek fixed shift se khisakta hai. Chhote group ko hilao. Uske har bunkar ke liye bade group ke map me `value - k` aur `value + k` ke counts jodo (k = 0 ho to ek hi look-up). Saare look-ups ke baad hi moved values insert karo. Bunkar sirf apne se kam se kam dugne group me jaata hai, to O(log n) baar hilta hai.

## Code likho

Input padho, `gapPairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:weaver-pay-notes-matching-gap-run]]

Time complexity O((n log n + q) log n) hai aur extra space O(n log n) hai.

Aam galti: Ek hi loop me ginna aur insert karna, jisse moved group ke andar ke pairs dobara ginte hain.

**Cross pairs chhoti side ko badi side me dhoondh kar gino, aur total 64 bit me rakho.**
