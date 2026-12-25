## Samasya

**Sabse chhota thela batao jo queue ko `T` minute ke andar pahuncha de.**

```text
Input   Output
4 22    7
3 5
2 1
4 1
3 6
```

Capacity 7 boriyan 1-2 aur 3-4 bhejti hai, 10 + 12 = 22 minute. Capacity 6, boriyan 3 aur 4 ko jod nahi sakti, to uska best 24 hai.

## Samasya samjho

- Ek chakkar queue ki lagataar boriyan le jaata hai jinka total wazan `C` tak ho.
- Uska time sirf sabse door wali dukaan par depend karta hai.
- Bada `C` chhote ka har plan rakhta hai, to sabse kam time kabhi badhta nahi.

> **Note:** Pura bhara thela hamesha sahi nahi: jagah chhodne se do door wali boriyan saath reh sakti hain.

## Hal tak pahuncho

### Example 1: aakhir me do door wali boriyan

Capacity 10, boriyan (wazan, doori): (5, 1), (5, 10), (5, 10). Pehla chakkar pura bharne par 20 + 20 = 40. Bori 1 akeli bhejne par 2 + 20 = 22.

**Kyun ye example?** Greedy cut dono door wali dukaanon ko alag kar deta hai.

### Brute force

Har capacity aur queue ke saare cuts aazmao. Har bori ke saath cuts do guna ho jaate hain.

### Optimal

`C` par sabse bhaari bori aur total wazan ke beech binary search karo. `best[i] = allowed j par min best[j] + 2·max(p[j+1..i])`. `best` kabhi ghatta nahi, to ek hi maximum wale cuts me sirf sabse baayan kaam ka hai. Deque me wo boriyan rehti hain jo baad wali sabse badi hain; har padosi jodi ek candidate deti hai, jo heap me rehta hai aur uski boriyan nikalne par phenk diya jaata hai. Deque ka front window ke start wala candidate deta hai.

## Code likho

Input padho, `smallestCart` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:smallest-cart-for-lane-deliver-run]]

Time complexity O(n log n log S) hai aur extra space O(n) hai.

Aam galti: har chakkar greedy se bharna.

**Check me greedy fail ho to DP lagao aur use tez karo.**
