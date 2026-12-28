## Samasya

**Wo grey dhoondho jo scan ko ink aur kagaz mein aise baante ki dono groups bade hon aur ek doosre se door.**

```text
Input        Output
2            20 8711.111111 0.998726
2 3          -1 0.000000 0.000000
10 200 10
200 20 200
1 2
255 255
```

Line 20 par groups ke means 13.333 aur 200 hain aur dono mein aadhe pixels, jisse 8711.111 milta hai; line 10 sirf 4672.222 deti hai.

## Samasya samjho

- `T` ke barabar wala pixel ink hai.
- Scan mein aane wale do greys ke beech ki saari lines ek hi kaam karti hain, isliye ties aam hain.
- Clearness 1 tabhi hai jab har group mein ek hi grey ho.

> **Note:** Saare pixels ka variance, groups ke andar ka variance plus $B$ hai. Isliye sabse bada $B$ har group ko jitna ho sake utna ek jaisa bhi banata hai.

## Hal tak pahuncho

### Example 1: chaar pixels

Greys 0, 0, 60, 90. Line 0: hisse 0.5 aur 0.5, means 0 aur 75, isliye B = 1406.25. Line 60: hisse 0.75 aur 0.25, means 20 aur 90, isliye B = 918.75. Sabse achhi line 0 hai. Variance 1518.75 hai aur clearness 0.925926.

**Kyun ye example?** Beech ka grey 60, 90 ke zyada paas hai, aur numbers ye turant dikhate hain.

### Brute force

255 lines mein se har ek ke liye saare pixels dobara baanto. 200,000 pixels par ye 51 million steps hain.

### Optimal

Sirf ye matter karta hai ki har grey ke kitne pixels hain. Scan par ek pass ke baad sab kuch 256 counts par chalta hai. Counts ka running sum ink group ka size hai, aur count guna grey ka running sum uska sum. Paper group ke liye total mein se ghatao, khaali group wali lines hatao aur pehli value lo jo sabse badi tak pahunche.

## Code likho

Input padho, `ink_line` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(H · W + 256) hai aur extra space O(256) hai.

Aam galti: Barabar achhi lines ko seedhe `argmax` se tulna karna. Kagaz par barabar do splits aakhri digit mein alag ho sakte hain, aur badi line galti se jeet jaati hai.

**Pixels ka saar ek baar banao, phir line ko us saar par chalne do.**
