## Samasya

**Har word ke liye jodo ki har key ke baad wo board par kitni baar dikhta hai.**

```text
Input   Output
5 2     2 7
ab<ab
ab
a
```

Board `a`, `ab`, `a`, `aa`, `aab` se guzarta hai. `ab` inme se do me hai, aur `a` in sab me kul 7 baar hai.

## Samasya samjho

- Board par pada word har key ke baad dobara gina jaata hai, jab tak wo wahan hai.
- `<` sirf aakhri letter hatata hai, to usse pehle ke letters apni jagah rehte hain.
- Total karib 5 billion tak ja sakta hai, isliye 64 bits chahiye.

> **Note:** Har key ke baad board me dobara dhoondna bahut slow hai. Iski jagah gino ki har occurrence kitni der zinda rehta hai.

## Hal tak pahuncho

### Example 1: type, erase aur dobara type

Keys `aa<a` aur word `aa` lo. Board `a`, `aa`, `a`, `aa` hota hai. Pehli baar ka doosra letter 1 key tak rehta hai, aur aakhir me type hua doosra letter bhi 1 key tak. Total 2 hai.

**Kyun ye example?** Backspace se wahi text do baar aata hai, aur dono ki umar alag-alag ginti hai.

### Brute force

Har key ke baad board banao aur har word dhoondo. 10^5 keys aur hazaron words par ye billions of steps hai.

### Optimal

Occurrence tab paida hota hai jab uska aakhri letter type hota hai, aur tab khatam jab wo letter mitta hai. Words ka automaton banao aur board ke har letter ki state ek stack me rakho. Letter jaaye to jitni keys wo raha utna uski state me jodo; aakhir me bache letters ke liye bhi yahi karo. State ka samay uske har suffix word ka bhi hai, isliye jod ko failure links par gehri states se upar bhejo. Har word ka total uske end node par padho.

## Code likho

Input padho, `screenTime` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:telegraph-board-letters-time-o-run]]

Time complexity O(n + 26 · L), L is the total length of the words hai aur extra space O(26 · L + n) hai.

Aam galti: har key par failure links par chalna. Linear time ka wada sirf badhte text ke liye hai, backspace use tod deta hai. Poora transition table banao.

**Undo ho to states stack me rakho aur har step ek lookup ka banao.**
