## Samasya

**Texts ko jude hue runs ki tarah rakho jo styles share karte hain, aur style ko uske aakhri run ke saath free karo.**

```text
Input                   Output
8                       namasteji:serif/12
append namas serif 12   yes
append teji serif 12    nama:bold/12 steji:serif/12
runs                    yes
format 1 4 bold 12      namasteji:bold/12
runs                    2 1 1
format 5 9 bold 12
runs
pool
```

Pehla format ek run ko do mein kaatta hai aur bold/12 banata hai. Doosre ke baad serif/12 ka koi run nahi bachta. Isliye do styles bani, ek drop hui, ek istemal mein hai.

## Samasya samjho

- Run matlab letters aur ek style ka reference. Wo reference ek istemal hai.
- Text apne runs jaanta hai; saare texts ke istemal sirf pool jaanta hai.
- Jodna har edit ka niyam hai, `erase` ka bhi, jahan kuch naya nahi aata.

> **Note:** Ye reference counting wala flyweight hai: share karne ke liye ek maalik chahiye jo jaane ki aakhri user kab gaya.

## Hal tak pahuncho

### Example 1: ek desk par do notes

Note ek `hello` hai mono/9 mein aur note do `bye` hai mono/9 mein: ek style, do istemal. Poore note ek ko bold/9 do: bold banti hai, mono ek istemal par aati hai aur rehti hai. Note do erase karo: mono zero par aati hai aur drop hoti hai.

**Kyun ye example?** Doosra note us style ko zinda rakhta hai jise pehla chhod chuka hai.

### Brute force

Har edit ke baad saare texts ke saare runs mein dhoondho ki kaun si style koi istemal nahi karta. Tab pool ko har text pata hona chahiye, aur har chhota edit sabka kharcha uthata hai.

### Optimal

Har edit wahi ek kadam hai: naye tukde banao, phir unhe set karo. `format` matlab baayan hissa, naya beech, daayan hissa; `erase` matlab baayan aur daayan. Ek private method padosiyon ko jodta hai, naye runs ki styles hold karta hai aur phir purani release karta hai. Isliye niyam ek hi jagah hain, aur koi edit unhe bhool nahi sakta.

```text
 StyledText (many) ------------> StylePool -----> «interface»
 append, format, erase, runs     get, hold,       StyleMaker
   |                             release, size     make, drop
   | 0..* in order                 |
   v                               | one for each font and size,
 Run                               | with the number of runs
 letters                           v that use it
 style (one counted use) ----> «interface» Style
                               name()
```

## Code likho

Ek `StyledText` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) for an edit, n letters of this text hai aur extra space O(n) hai.

Aam galti: Pehle release karna, ya `format` ko erase aur insert se banana. Ginti pal bhar ke liye zero chhooti hai, aur istemal wali style drop hokar phir banti hai.

**Purane ko chhodne se pehle naye ko pakdo.**
