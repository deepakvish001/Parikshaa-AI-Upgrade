## Samasya

**n oonchaiyon ke wo orders gino jahan ghamandi ghade peak aur sharmile ghade gaddha hon.**

```text
Input   Output
5       72
SAAPA
```

Sample 1 me fail hone wala ek hi niyam hai: ghada 4, ghade 5 ke bagal me nahi ho sakta.

## Samasya samjho

- Mood oonchai se juda hai, jagah se nahi.
- Sire wale ghade ka ek hi padosi hai.
- Ginti modulo 1000000007 me lete hain.

> **Note:** Ghada oonchai ke order me aata hai, to maujood padosi chhote hote hain aur baad wale bade.

## Hal tak pahuncho

### Example 1: teen ghade, mood SAA

Mood SAA lo. Ghada 1 pehle aata hai aur koi sira band kar sakta hai. Ghada 2 doosra block bana sakta hai ya pehle se chipak sakta hai. Ghada 3 row poori karta hai aur khula sira band karta hai. Saare 6 orders khush hain, kyunki ghada 1 sabse chhota hai.

**Kyun ye example?** Isse dikhta hai ki easy ghade har chaal allow karte hain.

### Brute force

Saare n! orders try karo. 15 ghadon par hi ek trillion se zyada orders hain.

### Optimal

Blocks ki ginti k aur band sire w rakho. Sharmila ghada naya block banata hai, k+1-w jagah, ya sira band karne wala block. Ghamandi ghada do padosi blocks ko k-1 tareekon se jodta hai, ya khule sire par chipak kar use band karta hai. Easy ghada ye sab kar sakta hai, aur kisi block ke ek taraf 2k-w tareekon se chipak bhi sakta hai. Jawab ek block aur dono sire band hai.

## Code likho

Input padho, `shelfRows` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:potter-shelf-proud-shy-pots-run]]

Time complexity O(n^2) hai aur extra space O(n) hai.

Aam galti: ye bhoolna ki row ke do sire andar ki jagahon se alag chalte hain.

**Chhote se bade daalo aur sirf blocks yaad rakho.**
