## Samasya

**Daamon ko circle me aise lagao ki kam se kam `D` wale jumps sabse zyada hon, aur ek aisa kram print karo.**

```text
Input       Output
5 3         3
8 1 2 9 5   1 5 9 2 8
```

`D = 3` par jodiyaan 1, 2 aur 8, 9 bahut paas hain. To kam se kam do badhti lines chahiye, aur 3 jumps sabse achha hai.

## Samasya samjho

- Circle me aakhri daam se pehle daam wala step bhi hai.
- Jump ke liye `D` ya zyada ka fark chahiye.
- Sabse achhi ginti wala koi bhi kram chalega.

> **Note:** Jumps ki ginti aur kram, dono check hote hain.

## Hal tak pahuncho

### Example 1: teen paas-paas daam

Daam 4, 5, 6, 10 lo, `D = 3`. 4, 5 aur 6 paas-paas hain, to `M = 3` aur zyada se zyada 1 jump. Kram 4, 10, 5, 6 me 4 se 10 jump hai.

**Kyun ye example?** Isse dikhta hai ki hadd paas wale daamon ki bheed tay karti hai, sirf barabar daam nahi.

### Brute force

Saare kram aazmao aur gino. 12 tokriyon me bhi croron kram hain.

### Optimal

Circle ko har us step par kaato jo jump nahi hai. Har tukda har step par kam se kam `D` badhta hai, to `D` se kam ki doori wale daamon me se ek hi rakh sakta hai. Aise sabse bade set me `M` daam hon to kam se kam `M` tukde hain, yaani zyada se zyada `n - M` jumps. Isse paane ke liye sort karo aur position `i` ko line `i mod M` me daalo. Line ke do padosi `M` positions door hain, to unka fark `D` ya zyada hai; warna `M + 1` daam paas-paas hote. Lines ek ke baad ek likho.

## Code likho

Input padho, `bigSteps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:round-counter-big-price-steps-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: `M` ko sabse zyada aane wala daam maan lena. Ye sirf `D = 1` par sahi hai.

**Wo bheed dhoondo jo todne par majboor karti hai, phir theek utni lines banao.**
