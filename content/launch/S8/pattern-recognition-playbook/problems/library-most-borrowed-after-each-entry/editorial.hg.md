## Samasya

**Har entry ke baad sabse zyada copies bahar wali kitaab batao.**

```text
Input   Output
5       7 3 7 3 7
+ 7
+ 3
+ 7
- 7
- 3
```

Kitaab 7 akeli aage hai, phir 3 barabar aakar chhote number se jeetti hai. Doosra `+ 7`, 7 ko aage le jaata hai. Uski wapsi se phir barabari, aur 3 lautne par sirf 7 bachti hai.

## Samasya samjho

- Ginti har kitaab ki alag hai, aur wapsi sirf apni ginti ghatati hai.
- Barabari me sabse chhota number.
- Kuch bahar na ho to jawab 0 hai, koi purani kitaab nahi.

> **Note:** Heap ke andar pehle se padi jodi ko badalna aasaan nahi. Isliye nayi jodi daalte hain aur purani ko baad me ignore karte hain.

## Hal tak pahuncho

### Example 1: leader wapas aata hai

`+ 4`, `+ 4`, `+ 9`, `- 4`, `- 4` lo. Screen 4, 4, 4 dikhati hai. Pehli wapsi ke baad dono ke paas 1 hai, to 4 hi rehta hai. Doosri wapsi ke baad 4 ki kuch nahi bachi aur 9 aage hai.

**Kyun ye example?** Isse dikhta hai ki heap ka top aisi jodi ho sakti hai jo ab sach nahi.

### Brute force

Har entry ke baad saari kitaabon me sabse badi ginti dhundho. 50000 alag kitaabon me ye karib 1.25 billion dekhna hai.

### Optimal

Ginti ki table rakho. Har badlav ke baad (nayi ginti, kitaab) jodi max-heap me daalo, jo pehle badi ginti aur phir chhota number pasand kare. Top padhne se pehle uski ginti table se milao. Alag ho ya 0 ho to pop karo. Har daali jodi zyada se zyada ek baar pop hoti hai, to kul kharcha chhota hai.

## Code likho

Input padho, `topBooks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:library-most-borrowed-after-ea-run]]

Time complexity O(q log q) hai aur extra space O(q) hai.

Aam galti: ek champion variable rakhna jo sirf issue par badalta hai. Champion ki wapsi lead kisi aur ko de sakti hai.

**Jab values badlein aur sirf maximum poochha jaaye, to nayi copies daalo aur purani baad me hatao.**
