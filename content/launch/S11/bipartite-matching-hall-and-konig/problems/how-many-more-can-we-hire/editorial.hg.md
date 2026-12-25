## Samasya

**Har mask ke liye batao us tarah ke kitne naye actors aa sakte hain ki koi bina costume na rahe.**

```text
Input   Output
2 2 3   1 2 2
3 2
2 1
1 3
1 2 3
```

Sets {1}, {2} aur {1,2} ke spare 1, 2 aur 2 hain. Sirf kind 1 wale naye actor ki seema {1} aur {1,2} me sabse chhota, yaani 1 hai.

## Samasya samjho

- `stock[j]` kism `j + 1` ke costumes ki ginti hai.
- Ek group me ek hi mask wale bahut actors hain, to actors arbon me ho sakte hain.
- Har sawaal asli troupe par poocha jaata hai.

> **Note:** Actors itne zyada hain ki ek ek karke match nahi ho sakta, par kismon ke sets sirf 2^18 hain.

## Hal tak pahuncho

### Example 1: chain me teen kismein

Stock 2, 2, 2. Do actors kind 1 ya 2 pehante hain, do kind 2 ya 3. Sirf kind 1 wale naye actor ke liye set {1} ka spare 2 hai, {1,2} ka 4 - 2 = 2 aur {1,2,3} ka 6 - 4 = 2. Jawab 2.

**Kyun ye example?** Kai bade sets me naya mask hota hai, aur unme se koi bhi seema ban sakta hai.

### Brute force

Har sawaal ke liye har bada set dekho aur groups dobara jodo. Ye arbon steps hain.

### Optimal

Hall theorem ke hisaab se sabko costume tabhi milta hai jab kismon ke har set T me utne costumes hon jitne actors ka mask T ke andar hai. Mask q wale naye actors har us T me gine jaate hain jisme q hai. To jawab un T ka sabse chhota spare hai. Saare T ke band actors subsets par sum se nikalo, stock se ghatao, phir usi tarah supersets ka minimum lo.

## Code likho

Input padho, `moreHires` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:how-many-more-can-we-hire-run]]

Time complexity O(m · 2^m + n + q) hai aur extra space O(2^m) hai.

Aam galti: sirf q ke barabar wala set dekhna. Bada set zyada tang ho sakta hai.

**Kismein kam aur log zyada hon to Hall kismon par lagao.**
