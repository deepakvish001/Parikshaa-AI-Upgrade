## Samasya

**Packets ke saare batwaaron me sabse bade share ko jodo.**

```text
Input   Output
3 4     40
```

3 packets aur 4 toliyon me 4 batwaare top share 3 wale, 12 top share 2 wale aur 4 top share 1 wale hain, to 40.

## Samasya samjho

- Toliyan alag hain, to (2,1,0,0) aur (1,2,0,0) do batwaare hain.
- Har packet diya jaata hai.
- Top share ek hi baar gina jaata hai, chahe kai toliyon ke paas ho.

> **Note:** 1 toli ho to jawab seedha `n` hai.

## Hal tak pahuncho

### Example 1: do toliyon me do packets

Batwaare (2,0), (1,1), (0,2) hain, top share 2, 1, 2, to 5. v se: v = 1 par saare 3 batwaaron me koi share kam se kam 1 hai. v = 2 par do me. 3 + 2 = 5.

**Kyun ye example?** Isse dikhta hai ki tail counts ka jod wahi total deta hai.

### Brute force

Har batwaara likho aur uska sabse bada number lo. Batwaaron ki ginti exponential badhti hai.

### Optimal

Top share `t` har `v`, 1 se `t` tak, ke liye 1 jodta hai. To jawab `v` par un batwaaron ki ginti ka jod hai jahan kisi toli ke paas kam se kam `v` ho. `j` toliyan chuno, har ek ko `v` packets do aur bache `n - j·v` khule baanto: `C(n - j·v + k - 1, k - 1)` tareeke. Inclusion-exclusion odd `j` wale jodta hai aur even `j` wale ghatata hai. Sirf `min(k, n/v)` tak ke `j` maayne rakhte hain, to kul kaam harmonic sum jitna hai.

## Code likho

Input padho, `biggestSum` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:holi-gulal-biggest-share-sum-run]]

Time complexity O(n log n + k) hai aur extra space O(n + k) hai.

Aam galti: sirf ek chuni toli gin lena, jisse batwaara har us toli ke liye dobara gin jaata hai jiske paas kam se kam `v` ho.

**Maximum har value ke liye ek haan ya na sawaal ka jod hai.**
