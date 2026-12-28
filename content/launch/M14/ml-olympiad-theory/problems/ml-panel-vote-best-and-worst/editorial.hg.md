## Samasya

**n mein se kam se kam k models ke sahi hone ka sabse chhota aur sabse bada chance nikalo, galtiyon ke saath chalne ke saare tareekon par.**

```text
Input         Output
2             0.400000000 0.900000000
3 2           0.050000000 0.200000000
0.6 0.6 0.6
3 2
0.9 0.1 0.1
```

Case 1 mein teen models ka rang 1.8 hai; uski do parat patti ka 0.9 dhakti hain, aur kuch bekaar nahi jaata.

## Samasya samjho

- Pattern sahi models ke 2^n sets mein se har ek ko ek chance deta hai.
- Sirf akele chances tay hain, isliye independence kai patterns mein se ek hai.
- Panel tab rukta hai jab `n - k + 1` ya zyada models galat hon.

> **Note:** 60 percent wale teen models 90 percent baar sahi vote kar sakte hain, ya sirf 40. Panel ko achha ye banata hai ki models kahan fail hote hain, sirf ye nahi ki kitni baar.

## Hal tak pahuncho

### Example 1: ek star aur teen madadgaar

p = 0.9, 0.3, 0.2, 0.1 aur k = 2. Poora sum 1.5 / 2 = 0.75 deta hai. Star ke bina har achhi jagah ko ek madadgaar chahiye: 0.6 / 1 = 0.6. Isliye high 0.6 hai: madadgaar kabhi overlap nahi karte aur star unke peeche khada hai.

**Kyun ye example?** Yahan poora sum zyada umeed deta hai, kyunki star ek jagah do baar nahi gina ja sakta.

### Brute force

2^n patterns mein se har ek ko chance do aur linear programme solve karo. Chhote panel ke liye ye jawab ko prove karta hai, 30 models par bekaar hai.

### Optimal

V achha hissa ho to kisi bhi `j` models ke bina use `k - j` parat chahiye, isliye $(k - j) V$ baaki ke sum se zyada nahi ho sakta. `j` sabse bade hatane par ye sabse kasa hua hai. Limit milti bhi hai: model `i` achhe hisse ka $\min(p_i, V)$ range. Sabse achhe V par inka sum kam se kam $kV$ hai, aur unhe ek ke baad ek rakho, ant par ghoom kar shuru se, to har jagah ko `k` parat milti hain. `low` wahi hai, galat models ke saath.

## Code likho

Input padho, `vote_range` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: "Sab saath fail hon" ko sabse bura case maan lena. Isme galtiyan bekaar jaati hain: kahin zaroorat se zyada galat models, kahin ek bhi nahi.

**Bound tabhi jawab hai jab tum use poora karne wala case bana bhi sako.**
