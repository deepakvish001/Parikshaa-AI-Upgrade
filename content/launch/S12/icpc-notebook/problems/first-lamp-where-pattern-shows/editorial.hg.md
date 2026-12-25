## Samasya

**Har start switch aur target ke liye batao ki target ban sake, usse pehle kitne switches paar karne honge.**

```text
Input     Output
4 5       1
5 3 6 1   2
1 5       3
1 6       -1
2 7       0
3 8
4 0
```

Switches 5, 3, 6, 1 me pehla kaam ek press se hota hai. Doosre me 5 aur 3 chahiye. Teesra switch 2 se shuru hota hai aur 6 aur 1 maangta hai. Value 8 ka bit kisi switch me nahi.

## Samasya samjho

- Switches dabane se unki values XOR se judti hain.
- Jawab paar kiye switches ginta hai, dabaye hue nahi.
- Target 0 ke liye chalna hi nahi padta.

> **Note:** `a[l..r]` se banne wali values ka set r badhne par sirf badhta hai.

## Hal tak pahuncho

### Example 1: teen switches aur ek target

Switches 6, 5, 3 aur target 3 lo, switch 1 se shuru. Switch 1 ke baad 0 aur 6 ban sakte hain. Switch 2 ke baad 5 aur 3 bhi, kyunki 6 XOR 5, 3 hai. To jawab 2 hai, jabki switch 3 akela bhi baad me 3 de deta.

**Kyun ye example?** Isse dikhta hai ki sabse paas wala raasta aage ke ek exact switch ki jagah do switches jod sakta hai.

### Brute force

l se chalo, banne wali har value rakho aur ek-ek switch jodo jab tak x na dikhe. Set me ek billion values ho sakti hain aur kaam 30000 hain.

### Optimal

l ko n se 1 tak le jao aur `a[l]` ko XOR basis me daalo. Har slot ek highest bit ka hai. Agar slot me bade number wala switch hai to swap karo, aur purane vector ko uske apne number ke saath neeche bhejo. Tab r tak ke number wale vectors theek `a[l..r]` ki values span karte hain. Jawab ke liye x ko slots se reduce karo aur use hua sabse bada number lo. x atak jaye to -1.

## Code likho

Input padho, `lampsNeeded` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:first-lamp-where-pattern-shows-run]]

Time complexity O((n + q) · 30) hai aur extra space O(n + q) hai.

Aam galti: slot me jo vector pehle aaya use hi rakhna. Basis span to sab karti hai, par numbers zarurat se bade rehte hain.

**Jo basis sabse paas wale elements rakhti hai wo har prefix ke sawal ek saath jawab deti hai.**
