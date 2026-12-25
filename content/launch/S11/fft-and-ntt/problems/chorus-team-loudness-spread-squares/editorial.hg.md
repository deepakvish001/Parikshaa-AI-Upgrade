## Samasya

**Har chorus size ke liye saare choruses par sabse tez minus sabse dheeme ka square jodo.**

```text
Input       Output
5           0 64 115 73 16
1 1 3 4 5
```

Awaazein 1 1 3 4 5 pehle se kram me hain. Size 2 ki jodiyaan 64 deti hain, aur size 5 ka bas poora chorus hai.

## Samasya samjho

- `a[i]` ek singer ki loudness hai, aur barabar awaaz wale bhi alag singers hain.
- Output me 1 se n tak har size ka ek total hai.
- Size 1 hamesha 0 deta hai.

> **Note:** Sort karne se koi chorus nahi badalta, sirf singers ko pukarne ka kram badalta hai.

## Hal tak pahuncho

### Example 1: teen sorted awaazein

2, 5, 9 lo. Ek jagah door wali jodiyaan 9 + 16 = 25 deti hain, aur do jagah door wali jodi 49. Size 2 ka total 74. Size 3 ka ek hi chorus hai, jisme beech wala singer dono siron ke beech hai, to sirf distance 2 ka jod 49 lagta hai.

**Kyun ye example?** Isse dikhta hai ki jodi kitne choruses me kaam aati hai, ye sirf sorted kram ki doori tay karti hai.

### Brute force

Har subset likho. Sirf jodiyaan hi `n = 80000` par lagbhag 3.2 billion hain.

### Optimal

Sort ke baad `d = j − i` wali positions i aur j, size k ke C(d−1, k−2) choruses ke sire hain. To jodiyon ko d se group karo. (a[i+d] − a[i])² ka jod, squares ke do range sums minus a[i]·a[i+d] ke jod ka double hai, aur ye aakhri hissa array aur uske ulte ka product hai. Aage, C(d−1, k−2) = (d−1)! / ((k−2)! · (d−k+1)!). Har jod ko (d−1)! se multiply karo, inverse factorials se correlate karo, aur (k−2)! se divide karo. Yahi doosra convolution hai.

## Code likho

Input padho, `spreadTotals` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:chorus-team-loudness-spread-sq-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: cross term ghatane ke baad modulus wapas na jodna, jisse totals me negative numbers reh jaate hain.

**Jab ginti sirf doori par depend kare, to pehle doori se jodo, phir doosre convolution se un sums ko phailao.**
