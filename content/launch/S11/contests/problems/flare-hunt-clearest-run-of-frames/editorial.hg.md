## Samasya

**Positive S wale runs me se S²/V sabse bada karne wala run nikaalo.**

```text
Input         Output
5             32 3
3 -1 6 -6 2
1 1 4 1 1
```

Frames 1 se 3 tak 64/6 dete hain, jo har doosre run se bada hai, to output `32 3` hai.

## Samasya samjho

- `S` unhi frames ki extra light aur `V` unka noise jodta hai.
- Sirf positive `S` ginta hai, to square se dark run ko fayda nahi.
- Jawab exact chahiye, isliye fractions cross products se compare hote hain.

> **Note:** Score additive nahi hai, to ek array par Kadane use nahi nikaal sakta.

## Hal tak pahuncho

### Example 1: ek halka par lamba flare

Light `3 3 3` aur noise `1 1 1` lo. Ek frame 9 deta hai, do 18, aur teeno 81/3 = 27. Light steady ho to lambai madad karti hai.

**Kyun ye example?** Dikhta hai ki na sabse bright frame ko jeetna zaroori hai, na sabse chhote run ko.

### Brute force

Saare runs try karo. 60000 frames par ye 1.8 billion runs hain, har ek par badi comparison.

### Optimal

Point `k` ko `(v_1 + … + v_k, a_1 + … + a_k)` maano. Run `point j − point i` hai jahan `i < j`, aur score `y²/x` hai jab `y > 0`. Ye function convex hai aur `y` ke saath badhta hai, to best difference upper hull ka vertex hai. Points ko beech se baanto aur dono halves solve karo. Crossing runs ke liye "right point minus left point" set ka upper hull, right upper chain aur ulti left lower chain ka Minkowski sum hai. x pehle se sorted hai, to chains aur unke edges ka merge linear hai. Kul O(n log n).

## Code likho

Input padho, `clearestRun` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:flare-hunt-clearest-run-of-fra-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: ratio guess karke baar baar Kadane chalana, jo local maximum par ruk sakta hai.

**Do sums ke convex score ke liye sirf hull vertices chahiye.**
