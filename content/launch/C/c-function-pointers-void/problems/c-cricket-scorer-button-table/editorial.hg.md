## Samasya

**Chaar buttons ko data ki tarah kaise rakho, taaki naam se chalne wala function chun liya jaaye?**

```text
Input    Output
3        run undo boost best
run 10   10
run 5    15
undo 3   12
```

Do `run` se 10 aur 15 bante hain, aur `undo 3` score ko 12 kar deta hai.

## Samasya samjho

- Pehli output line tumhare array se banti hai, isliye uska order aur ant ka nishaan zaroori hai.
- Sirf theek wahi naam button dabata hai.
- Teen buttons mein result par limit hai.

> **Note:** anjaan naam kuch nahi badalta.

## Hal tak pahuncho

### Example 1: milte julte naam

`run 4` ke baad `runs` aata hai. `strcmp` batata hai ki wo `run` se alag hai, to koi button match nahi hota aur `?` print hota hai. Score 4 hi hai, aur `best 3` 4 ko rakhta hai.

**Kyun ye example?** pehle teen letters compare karte to `run` dab jaata.

### Brute force

Har naam ke liye ek `if` aur andar rule, chaar buttons ke liye chal jaata hai. Par har naye button ko padhne wale loop mein ek aur branch chahiye, aur naamon ki list dobara likhni padti hai.

### Optimal

`buttons` ke har element mein naam aur `int (*)(int, int)` type ke function ka address hai. `findButton` NULL naam tak chalta hai, `strcmp` se compare karta hai aur element ka address lautata hai. Caller `b->apply(score, x)` chalata hai. Naya button array ki ek aur line hai. `boost` mein multiply se pehle `long long` banao.

## Code likho

Input padho, `findButton` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: naam `==` se compare karna, jo address compare karta hai, ya `strncmp` se, jo lambe shabd bhi maan leta hai.

**Naam aur function pointer ki table code ko data bana deti hai.**
