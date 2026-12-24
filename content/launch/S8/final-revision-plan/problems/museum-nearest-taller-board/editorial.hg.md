## Samasya

**Har board ke liye sabse paas wala strictly ooncha board batao, barabari me baayein wala.**

```text
Input       Output
5           5 1 1 3 -1
5 2 4 1 7
```

Heights 5 2 4 1 7 me boards 2, 3 aur 4 ke paas baayein aur daayein barabar doori par choice hai, to baayein wala aata hai. Board 1 ke paas sirf board 5 hai, aur board 5 ke paas koi nahi.

## Samasya samjho

- Boards 1 se number hote hain.
- Barabar height ko ooncha nahi ginte.
- `-1` sirf sabse badi height wale boards par aata hai.

> **Note:** Dono taraf me se paas wala chahiye, sabse ooncha nahi.

## Hal tak pahuncho

### Example 1: do oonche boards ke beech chhota board

Heights 6 1 2 9 lo. Board 2 ko baayein ek kadam par 6 dikhta hai, to wo board 1 batata hai. Board 3 ko daayein ek kadam par 9 aur baayein do kadam par 6 dikhta hai, to wo board 4 batata hai.

**Kyun ye example?** Doosra case dikhata hai ki paas wali taraf jeetti hai, chahe wo daayein ho.

### Brute force

Har board se ek ek jagah bahar ki taraf badho. Sab boards barabar hon to har walk poora hall paar karta hai, kul karib das billion steps.

### Optimal

Sawaal ko taraf ke hisaab se todo. Baayein se daayein chalte hue girti heights wale positions ka stack rakho. Naya board daalne se pehle har wo board pop karo jo usse ooncha nahi: naya board aage walon ke zyada paas hai aur kam se kam utna ooncha. Top baayein ka sabse paas ooncha board hai. Daayein se bhi yahi karo. Phir chhoti doori chuno, barabari me baayein. Har position zyada se zyada ek baar push aur pop hota hai.

## Code likho

Input padho, `closestTaller` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:museum-nearest-taller-board-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: sirf strictly chhote boards pop karna, jisse barabar board top par reh jaata hai aur ooncha maana jaata hai.

**Dono taraf wala nearest sawaal matlab do ek-taraf stack aur ek comparison.**
