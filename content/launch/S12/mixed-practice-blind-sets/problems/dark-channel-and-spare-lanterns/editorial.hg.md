## Samasya

**Wo pehla minute batao jab fixed lamps aur k laalten milkar har cell roshan kar dein.**

```text
Input    Output
10 2 1   2
2 0
9 1
```

Minute 2 par sirf cells 5 se 7 andhere bachte hain, aur width 5 wali ek laalten unhe dhak deti hai.

## Samasya samjho

- Roshni kabhi ghatati nahi, to jo minute chalta hai wo aage bhi chalta rahega.
- Jis lamp ka start minute `t` ke baad hai, wo minute `t` par kuch nahi deta.
- Minute `t` par ek laalten `2t + 1` cells ka block dhakti hai.

> **Note:** Laalten ko fark nahi padta ki uske neeche kuch cells pehle se roshan hain.

## Hal tak pahuncho

### Example 1: do chhote gaps aur ek laalten

9 cells lo, lamps cells 1, 5 aur 9 me, sab minute 0 se on, aur ek laalten. Minute 1 par andhere cells 3 aur 7 hain. Width 3 wali laalten dono ko nahi pakad sakti. Minute 2 par kuch andhera nahi, to jawab 2 hai.

**Kyun ye example?** Isse dikhta hai ki door wale gaps ko alag laalten chahiye, jabki paas wale gaps ek laalten baant sakte hain.

### Brute force

Har minute try karo aur har cell mark karo. Cells aur minute ek billion tak hain, to ye kabhi khatam nahi hoga.

### Optimal

Minute par binary search karo, 0 se sabse jaldi start plus L tak. Minute `t` par har roshan interval `x + s - t` se shuru hota hai, to `x + s` se ek baar sort har minute ke liye kaam aata hai. Isi order me lamps sweep karo aur rakho ki roshni kahan tak pahunchi. Har andhere gap ko uske left end se saath saath laalten rakhkar bharo. Aakhri laalten gap se bahar nikal sakti hai, to uski pahunch yaad rakho aur agle gap me jo cells wo dhak chuki hai unhe chhodo. Sabse left andhere cell se bharna best hai, kyunki us cell ko dhakne wali koi bhi laalten right khiskakar wahin se shuru ki ja sakti hai, bina nuksaan ke.

## Code likho

Input padho, `firstBrightMinute` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:dark-channel-and-spare-lantern-run]]

Time complexity O(n log n + n log(L + max s)) hai aur extra space O(n) hai.

Aam galti: har gap ko alag round up karna, jisse ek ki jagah do laalten maangi jaati hain.

**Time par search karo, phir left se greedy dhako aur overhang aage le jao.**
