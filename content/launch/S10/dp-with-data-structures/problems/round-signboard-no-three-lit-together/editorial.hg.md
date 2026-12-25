## Samasya

**Har rate change ke baad circle par best total nikaalo jisme teen padosi panels na jalein.**

```text
Input       Output
5 2         15
5 5 1 1 5   19
3 5
4 9
```

Pehle change ke baad rates 5 5 5 1 5 hain. Panels 2, 3 aur 5 jalane par 15 milta hai, kyunki 1, 2 aur 3 teeno nahi jal sakte.

## Samasya samjho

- Panels circle me hain, to aakhri aur pehla panel padosi hain.
- Changes tike rehte hain, to rates jamte jaate hain.
- Jawab 32 bits se bada ho sakta hai.

> **Note:** Har change par poora DP sahi hai, par har baar lagbhag saara kaam dobara karta hai.

## Hal tak pahuncho

### Example 1: chaar barabar panels

Chaar panels lo, har ek 6 kamata hai. Chaar ke circle me koi bhi 3 panels kahin na kahin lagataar padosi hote hain. To sirf 2 jal sakte hain, aur best 12 hai.

**Kyun ye example?** Circle ki wajah se 3 ka set line me theek dikhta hai par ring me galat hai.

### Brute force

Har change par panels par ek DP 20000 guna 20000 steps leta hai, worst case me bahut slow.

### Optimal

Memory ko aakhir me lagataar jalte panels ki ginti maano. Panel memory `s` ko dark rehkar 0 par bhejta hai, ya `s < 2` ho to rate kamakar `s + 1` par. Ye 3 by 3 table hai. Do padosi tables har pair ke liye beech ki best memory lekar judti hain. Segment tree judi hui tables rakhta hai, to change ek path theek karta hai. Circle me panel 1 se pehle ki memory panel `n` ke baad wali ke barabar hai, to jawab best diagonal entry hai.

## Code likho

Input padho, `bestEarnings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:round-signboard-no-three-lit-t-run]]

Time complexity O(27 (n + q log n)) hai aur extra space O(9 n) hai.

Aam galti: poori pehli row padhna, jo board ko seedhi line maan leta hai.

**DP step ko matrix banao, to change ek tree path ban jaata hai.**
