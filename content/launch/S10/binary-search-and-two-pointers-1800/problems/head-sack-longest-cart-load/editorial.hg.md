## Samasya

**Lagataar boriyon ka sabse bada block dhoondo jisme ek allowed bori ko chhod kar baaki thele par aa jaayein, aur uska start.**

```text
Input         Output
6 10 6        3 2
7 4 5 6 3 9
```

Block 4, 5, 6 ka total 15 kg hai. 6 kg wali bori `h = 6` tak hai, to wo sir par jaati hai aur thele par 9 kg rehta hai.

## Samasya samjho

- `c` sirf thele ki limit hai, sir wali bori ki nahi.
- `h` sirf sir wali bori ki limit hai. Isse bhaari bori thele par hi jaayegi.
- Sir khaali bhi reh sakta hai.

> **Note:** Tay block me sir ke liye best choice wo sabse bhaari bori hai jo `h` tak ki ho.

## Hal tak pahuncho

### Example 1: beech me ek bhaari bori

`c = 8`, `h = 5` aur wazan 3, 5, 9, 2 lo. Block 3, 5 me thele par 3 kg chahiye. 9 jodne par total 17 hota hai, aur sir sirf 5 le sakta hai, to thele par 12 kg. Ye zyada hai, to left end chalta hai jab tak window me sirf 9 na bache, wo bhi bhaari hai, phir window khaali ho jaati hai.

**Kyun ye example?** Sabse bhaari bori hamesha sir par nahi ja sakti.

### Brute force

Har position se shuru karke boriyan jodo jab tak thela bhaari na ho jaaye. 100000 boriyan sab fit hon to ye karib 5 billion additions hain, bahut slow.

### Optimal

Thele ka wazan `total - top` hai, jahan `top` block ki sabse bhaari bori hai jo `h` tak ho. Nayi bori `x` total ko `x` badhati hai aur `top` ko zyada se zyada `x`, to block badhne par thele ka wazan kabhi ghat-ta nahi. Isliye fail hua block fail hi rehta hai, aur left end ko peeche nahi laana padta. Right end ek-ek step badhao. Sir par aa sakne wali boriyan ghat-te wazan wali deque me rakho, to front hi `top` hai. Thela `c` se zyada ho to left wali bori nikaalo. Block tabhi record karo jab wo strictly bada ho.

## Code likho

Input padho, `longestLoad` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:head-sack-longest-cart-load-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `h` check kiye bina block ki sabse bhaari bori sir par rakhna.

**Two pointers se pehle check karo ki window badhne se wo sirf kharab hi ho sakti hai.**
