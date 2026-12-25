## Samasya

**Paas-paas ke bags ke wo blocks gino jinhe van zyada se zyada `K` trips me le ja sake.**

```text
Input     Output
4 10 2    8
6 7 5 3
```

`C = 10` par `6 7 5 3` me run `6 7 5` ko teen trips chahiye, aur poori line ko bhi. Baaki 8 runs ko do tak.

## Samasya samjho

- Ek trip me zyada se zyada do bags.
- Ek trip ke bags padosi hona zaroori nahi.
- Sirf run khud ek block hona chahiye.

> **Note:** Run me bag jodne se trips kabhi kam nahi hote. To har right end ke liye achhe starts ek suffix banate hain.

## Hal tak pahuncho

### Example 1: ek run jisme kamre ka dhyan rakhna padta hai

`C = 10` aur bags `8, 6, 3, 2` lo. Bag 8 sirf 2 tak wale bag ke saath ja sakta hai, aur bag 6 ko 4 tak wala chahiye. `8+2` aur `6+3` se 2 trips bante hain.

**Kyun ye example?** Isse dikhta hai ki sabse bhaari bags ke paas sabse kam jagah hai, to partners dhyan se dene padte hain.

### Brute force

Har run sort karke sabse bhaari ko sabse halke ke saath jodo. Karib `n^2/2` runs hain, bahut slow.

### Optimal

Achhe starts suffix hain, to two pointers chalao. Window ko `bags - pairs` trips chahiye. Bhaari bag sirf halke ke saath jodta hai. Halke bag ko uske wazan `w` par `(` likho aur bhaari ko uski bachi jagah `C - w` par `)`. Bhaari-halka jod tabhi fit hota hai jab `(`, `)` se pehle aaye, to aise sabse zyada pairs matched brackets ki ginti hain. Bache halke bags aapas me jud jaate hain. Do padosi bracket blocks `min(open of left, close of right)` se merge hote hain, to segment tree bags aate-jaate ginti rakhta hai.

## Code likho

Input padho, `countRuns` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cash-bag-runs-the-van-can-clea-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: same number par `)` ko `(` se pehle rakhna. Tab theek `C` wale do bags chhoot jaate hain.

**Jo greedy bracket matching hai wo merge ho sakta hai, aur merge hone wala greedy slide kar sakta hai.**
