## Samasya

**Har jagah ke liye uske suffix ki har doosre suffix ke saath common shuruaat ki lengths jodo.**

```text
Input   Output
abab    2 1 2 1
```

`abab` me sirf jode (1,3) aur (2,4) milte hain, 2 aur 1 sur ke liye.

## Samasya samjho

- `i` aur `j` ka echo wahan se shuru hone wale suffixes ka common prefix hai.
- `j` ko `i` se alag hona chahiye.
- Scores 32-bit range paar kar sakte hain.

> **Note:** Ek jaise suron wala gaana sabse bade scores deta hai, ek jagah ke liye karib 2.4 billion; totals 64-bit me rakho.

## Hal tak pahuncho

### Example 1: teen sorted suffix

`aab` lo. Sorted suffix `aab`, `ab`, `b` hain aur padosi LCP 1 aur 0. Neeche jaate hue `ab` ko `aab` se 1 milta hai aur `b` ko 0. Upar jaate hue `ab` ko 0 aur `aab` ko 1. Scores 1 1 0 hain.

**Kyun ye example?** Har joda ek baar upar se aur ek baar neeche se dikhta hai.

### Brute force

Har jode ko ek ek sur milao. Ye 2.4 billion jode hain, aur repetitive gaana har comparison ko lamba kar deta hai.

### Optimal

Sorted order me do suffixes ka common prefix unke beech ka sabse chhota LCP hai. Order me neeche jaate hue naya LCP har us purani value ko ghata deta hai jo usse badi hai. Ek stack barabar values ke groups unki ginti ke saath rakhta hai. Jo group naye value se chhote nahi unhe pop karo, ginti jodo aur total theek karo. Wahi total current suffix ko upar se milta hai. Neeche wale suffixes ke liye upar jaate hue yahi karo.

## Code likho

Input padho, `echoScores` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:echo-score-of-every-song-start-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: group pop karke uski ginti bhool jaana. Tab kuch purane suffix jod se gayab ho jaate hain.

**Running minimums ka jod ginti wala monotonic stack hai.**
