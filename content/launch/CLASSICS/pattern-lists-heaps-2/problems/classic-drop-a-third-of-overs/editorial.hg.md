## Samasya

**`3n` overs me se theek `n` kaato taaki early spell minus late spell sabse chhota ho.**

```text
Input         Output
2             -2
7 9 5 8 4 6
```

Teesre over ke baad wali deewar se early runs 7 aur 5 aur late runs 8 aur 6 milte hain. Value 12 - 14 = -2 hai.

## Samasya samjho

- Bache hue overs ka order kabhi nahi badalta.
- Early spell poora late spell se pehle hai, to unke beech ek deewar hai.
- Deewar position `n` se `2n` tak kahin bhi khadi ho sakti hai.

> **Note:** Deewar ke left me chhote numbers chahiye aur right me bade, aur dono choices alag-alag hain.

## Hal tak pahuncho

### Example 1: har taraf ek over

`n = 1` aur runs 6, 1, 8 lo. Pehle over ke baad deewar se early 6 aur late 8, value -2. Doosre ke baad deewar se early 1 (6 aur 1 me chhota) aur late 8, value -7. Jawab -7 hai.

**Kyun ye example?** Doosri deewar jeet-ti hai kyunki left side ke paas chunne ka mauka tha.

### Brute force

Kaatne wale `n` overs ka har set try karo. `n = 33333` par sets ki ginti me hazaron digits hote hain, ye chal hi nahi sakta.

### Optimal

Left se right chalo. Ab tak ke `n` sabse chhote runs max-heap me rakho: naya daalo, sabse bada nikaalo, aur sum store karo. Right se left min-heap chalao jo `n` sabse bade rakhe. Har deewar par stored left sum me se right sum ghatao. Sab kuch `O(n log n)` hai. Interviewer aage do deewaron ya alag ginti kaatne ka sawaal pooch sakta hai.

## Code likho

Input padho, `minDifference` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-drop-a-third-of-overs-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: deewar beech me fix kar dena, ya sums ko 32-bit integer me rakhna.

**Jab do sides alag ho, to border fix karo aur har side ko heap se sambhalo.**
