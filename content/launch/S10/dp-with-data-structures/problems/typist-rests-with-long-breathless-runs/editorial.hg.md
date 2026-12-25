## Samasya

**Break positions aise chuno ki har run me zyada se zyada K characters hon aur breaks ka kharcha sabse kam ho.**

```text
Input       Output
5 10        6
4 5 3 6 2
7 2 9 4
```

Lines 2 aur 4 ke baad break lene par runs 9, 9 aur 2 characters ke bante hain aur cost 2 + 4 = 6 hai.

## Samasya samjho

- `len[i]` line `i` ka size hai, characters me.
- `cost[i]` tabhi dena hai jab line `i` ke baad break liya jaye.
- Agar saari lines ek run me aa jaayein, to jawab 0 hai.

> **Note:** Jab tak ho sake type karte rehna sahi nahi, kyunki pehle wala break bahut sasta ho sakta hai.

## Hal tak pahuncho

### Example 1: ek sasta shuruaati break

2, 2, 2, 2 characters ki lines lo, K = 6, costs 9, 1, 9. Run poora bharne tak type karo to line 3 ke baad break aur 9 dena padta hai. Line 2 ke baad break 1 ka hai aur runs 4 aur 4 ke bante hain.

**Kyun ye example?** Isse dikhta hai ki sabse bhara run sabse sasta choice nahi hota.

### Brute force

best[i] line i ke baad break wala sabse sasta cost hai, aur har purana break j try karo jiska run fit ho. Bahut bade K par 10^5 lines ke liye karib 5 billion pairs ban jaate hain.

### Optimal

best[i] = cost[i] + sabse chhota best[j] jahan prefix[i] - prefix[j] zyada se zyada K ho. i badhne par pehla allowed j peeche nahi jaata. Badhte best values wale indexes ki queue minimum aage deti hai, aur har index ek baar aata aur ek baar jaata hai.

## Code likho

Input padho, `minTiredness` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:typist-rests-with-long-breathl-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: aage se sirf ek purana index hatana; lambi line aane par kai ek saath bahar ho sakte hain.

**Sarakti window aur uska minimum ho to monotonic queue socho.**
