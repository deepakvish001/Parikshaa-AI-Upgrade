## Samasya

**Sirf tile-frame tests se, zyada se zyada 30n + 100 baar, k-vi sabse chhoti tile aur uska frame dhoondo.**

```text
Input     Output
4 2       4 1
3 1 4 2
2 4 1 3
```

Tiles ke sizes 3, 1, 4, 2 hain, to doosri sabse chhoti tile 4 number wali hai. Frame 1 ka size 2 hai, to wo fit hota hai.

## Samasya samjho

- `ask(i, j)` ek tile ko ek frame se compare karta hai, ek hi tarah ke do cheezon ko kabhi nahi.
- Jawab do numbers hain: ek tile aur usme fit hone wala frame.
- Limit n ka chhota multiple hai, bade n par n log n se bahut kam.

> **Note:** Chhupa hua order sorted ya reversed ho sakta hai, isliye pivot ka fixed rule har round me kharab ho sakta hai.

## Hal tak pahuncho

### Example 1: do rounds

Tile sizes 5, 2, 4, 1, 3 aur k = 4 lo. Maano pivot frame ka size 2 hai. Ek tile chhoti, ek fit, teen badi, to fit tile ki rank 2 hai. Teen badi tiles aur frames rakho aur unme rank 2 dhoondo. Size 4 wale pivot se ek tile chhoti hai, to uski rank 2 hai, aur wahi jawab hai.

**Kyun ye example?** Isse dikhta hai ki ek round ke baad kaafi kaam gayab ho jaata hai aur badi side me jaane par k ghatta hai.

### Brute force

Har frame lo, saari tiles try karo, aur chhoti gino. Isme karib n^2 tests lagte hain, n = 50000 par 2.5 billion.

### Optimal

Ek random frame chuno aur har candidate tile ko usme test karo. Isse uski tile milti hai aur baaki tiles bant jaati hain. Ab us tile ko har doosre candidate frame se test karo, jisse frames bhi waise hi bant jaate hain. Pair ki rank chhoti tiles se ek zyada hai. Agar wo k hai to ruko. Warna tiles aur frames dono ki ek hi side rakho, aur upar jaate waqt k ghatao. Random pivot average me ek fixed hissa hi chhodta hai, to saare rounds milkar karib 7n tests lete hain.

## Code likho

Input padho, `kthPair` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tiles-and-frames-kth-pair-run]]

Time complexity O(n) expected hai aur extra space O(n) hai.

Aam galti: bache hue me se pehla frame pivot lena. Sorted input par har round sirf ek tile hatata hai.

**Jab do sets ko andar compare nahi kar sakte, to har set doosre ka paimana banta hai.**
