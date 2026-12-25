## Samasya

**Har parchi ke baad batao ki ab tak ke lots se sabse zyada kitna commission mil sakta hai.**

```text
Input   Output
5       30
2 30    80
1 50    120
2 70    120
1 20    130
3 10
```

Slots 1 aur 2 me 30, 50 aur 70 wale lots me se sirf do aate hain, to 50 aur 70 rehte hain. Baad me 10 wala lot slot 3 leta hai.

## Samasya samjho

- Lots ka set tab fit hota hai jab har `T` ke liye unme se zyada se zyada `T` ka `d ≤ T` ho.
- Hata hua lot kabhi wapas nahi aata: aur parchiyan use chunna mushkil hi karti hain.
- `n` se bada `d`, `n` jaisa hi hai.

> **Note:** Ek parchi best set me zyada se zyada ek lot andar aur ek bahar karti hai.

## Hal tak pahuncho

### Example 1: der wale slot ka ek sasta lot

Parchiyan (3, 1), (1, 50), (1, 60) lo. Do ke baad dono fit hain aur total 51. Teesri slot 1 ko overfull karti hai, to `d ≤ 1` ka sabse sasta lot jaata hai, yaani 50 wala. Total 61 hai, 110 nahi.

**Kyun ye example?** Sabse sasta lot 1 deta hai, par use hatane se slot 1 ko madad nahi milti.

### Brute force

Har parchi ke baad har subset try karo. Bees parchiyon ke aage ye namumkin hai, aur har baar shuru se greedy bhi quadratic hai.

### Optimal

`slack[T] = T` minus `d ≤ T` wale chune lots rakho. Naya lot har `T ≥ d` ka slack ghatata hai. Wo negative ho to pehla aisa `T` ek block batata hai jisme ek lot zyada hai; `d ≤ T` wala sabse sasta chuna lot hatao aur slack wapas badhao. Ek segment tree slack rakhta hai, aur `d` se sorted lots par doosra tree prefix ka sabse sasta dhoondhta hai.

## Code likho

Input padho, `bestAfterEach` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:best-commission-after-every-sl-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: poore set ka sabse sasta lot hatana. Wo overfull slots ke bahar ho sakta hai.

**Ek item bhare hue set ko tode to us hisse ka sabse sasta item hatao jo zyada bhar gaya hai.**
