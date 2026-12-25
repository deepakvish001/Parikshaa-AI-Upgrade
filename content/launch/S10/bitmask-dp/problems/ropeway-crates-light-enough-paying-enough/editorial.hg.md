## Samasya

**Crates ke wo sets gino jinka wazan limit tak ho aur kiraya target se kam na ho.**

```text
Input   Output
4 5 4   2
2 3
3 2
4 5
7 1
```

Sirf crate 3 akela, aur crates 1 aur 2 saath me, itne halke hain aur kaafi kiraya dete hain. To jawab 2 hai.

## Samasya samjho

- Set ki pehchaan ye hai ki usme kaunse crates hain, to ek jaise crates bhi alag sets banate hain.
- Dono niyamon me barabar hona chalta hai.
- Jawab 2^32 tak ho sakta hai, to 64-bit type me rakho.

> **Note:** Wazan par table banana namumkin hai, kyunki wazan ek billion tak hai. Saare sets ki table 32 crates ke liye bahut badi hai.

## Hal tak pahuncho

### Example 1: do chhote halves

Maano left half ke sets (0,0) aur (3,4) hain, aur right half ke (0,0), (2,5) aur (6,1), limit 5 aur target 4. Left set (3,4) ke paas 2 ki jagah hai: right sets (0,0) aur (2,5) fit hote hain aur dono kaafi kiraya dete hain, to 2 pairs. Set (0,0) ke paas 5 ki jagah hai: do fit hote hain, aur sirf (2,5) 4 deta hai. Total 3.

**Kyun ye example?** Isse dikhta hai ki ek limit sorting ke kram se sambhalti hai, aur doosri ginti se.

### Brute force

Saare 2^32 sets aazmao aur har ek ko jodo. Ye karib 4 billion sets hain, ek second se bahut zyada.

### Optimal

Crates ko zyada se zyada 16 ke do halves me baanto aur har half ka har set banao. Poora set matlab ek left set aur ek right set. Right sets ko wazan se sort karo. Left sets ko bhaari se halke ki taraf lo, to jagah limit - weight sirf badhti hai, aur har right set ek hi baar judta hai. Sorted right fares par ek Fenwick tree jude hue sets rakhta hai. Usse poochho ki kitno ka kiraya target minus left kiraya ya zyada hai.

## Code likho

Input padho, `countLoads` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ropeway-crates-light-enough-pa-run]]

Time complexity O(2^(n/2) · n) hai aur extra space O(2^(n/2)) hai.

Aam galti: fit hone wale sets me sirf sabse bada kiraya rakhna. Usse pata chalta hai ki koi pair chalega, ye nahi ki kitne.

**Do halves aur ek sort, 4 billion sets ko kuch million steps bana dete hain.**
