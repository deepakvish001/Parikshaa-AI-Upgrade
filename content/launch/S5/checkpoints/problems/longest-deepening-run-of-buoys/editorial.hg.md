## Samasya

**Batao line par strictly badhti gehraiyon ki sabse lambi run me kitne buoys hain.**

```text
Input       Output
5 3         3
7 9 2 4 5
2 5 1 0 4
```

Rassiyon se kram 3, 1, 2, 5, 4 milta hai. Gehraiyan 2, 7, 9, 5, 4 hain. Run 2, 7, 9 me teen buoys hain, aur uske baad kuch nahi badhta.

## Samasya samjho

- `head` se walk shuru hoti hai, aur `next[i] = 0` par ruk jaati hai.
- Buoy ke number sirf naam hain. Kram rassiyon se aata hai.
- Barabar gehrai run ko tod deti hai.

> **Note:** Line ko kisi nayi list me copy karne ki zaroorat nahi. Teen variables kaafi hain.

## Hal tak pahuncho

### Example 1: do chhoti chadhaiyan

Line ke kram me gehraiyan 4, 6, 3, 5, 8 lo. 4 par run 1 hai, 6 par 2, 3 par wapas 1, phir 5 par 2 aur 8 par 3. Best value 3 hai.

**Kyun ye example?** Doosri chadhai pehli se lambi hai, to sirf pehli run rakhne se galat jawab aata.

### Brute force

Gehraiyan line ke kram me copy karo aur har shuruaat se aage badho jab tak gehrai badhe. 100000 buoys ki poori badhti line par ye karib 5 billion steps hai.

### Optimal

`head` se line par ek baar chalo. Har buoy par agar gehrai pichhli se zyada hai, to run me 1 jodo. Warna run 1 kar do. Best run update karo aur ye gehrai yaad rakho.

## Code likho

Input padho, `deepestRun` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:longest-deepening-run-of-buoys-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: depth array ko left se right padhna. Line rassiyon se banti hai, to `next` ke peechhe chalo.

**List par best hissa nikaalne ke liye bas pichhli value aur do counters chahiye.**
