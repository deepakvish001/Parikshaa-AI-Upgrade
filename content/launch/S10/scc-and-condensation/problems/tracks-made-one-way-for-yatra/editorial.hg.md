## Samasya

**Har two-way raaste ko aise direction do ki gaon kam se kam circles me baten.**

```text
Input   Output
4 4     2 3
1 2 2
2 3 2
3 1 2
3 4 1
```

Teeno two-way raaste ek hi taraf ghoom sakte hain, jisse gaon 1, 2 aur 3 saath rehte hain. Gaon 4 se wapas koi raasta nahi.

## Samasya samjho

- Direction dene se sirf chaal ghatti hai, to circles dono direction khuli hone wale groups se bade nahi ho sakte.
- Do gaon ke beech kai raaste alag alag raaste hain.
- Group ke do hisson ke beech akela two-way raasta sirf ek hi direction me chalega.

> **Note:** Circles ki best ginti aur sabse bada best circle, dono ek hi direction chunav se milte hain.

## Hal tak pahuncho

### Example 1: do triangle aur ek link

Two-way raaston ke triangle 1 2 3 aur 4 5 6 lo, aur ek two-way raasta 3 se 4. Abhi chhe gaon ek group hain. Link 3 se 4 ko ek taraf point karna padega, to jawab 3 gaon ke 2 circles hai.

**Kyun ye example?** Link two-way rehte hue kaam ka lagta hai, direction milte hi fail ho jaata hai.

### Brute force

Har two-way raaste ki dono directions try karo. 60000 raaston ke saath ye namumkin hai.

### Optimal

Har two-way raaste ko do arcs maan kar strong components nikaalo. Component ke andar jis raaste ko hataane se wo do tukdon me bate, wo two-way hi hoga, aur direction milte hi circle tod dega. Aise saare bridges kaato, jo component ke har raaste ke undirected roop par milte hain. Jo bacha usme bridge nahi aur wo ab bhi strongly juda hai, to use ek circle banane wali directions di ja sakti hain. Low-link search jo sirf aane wala raasta skip kare, bridges dhoondh leti hai.

## Code likho

Input padho, `yatraPlan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tracks-made-one-way-for-yatra-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: poore map me bridges dhoondhna, ya sirf two-way raaston me.

**Mixed map: pehle strong components, phir har ek ke andar bridges.**
