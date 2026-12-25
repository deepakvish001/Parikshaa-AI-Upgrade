## Samasya

**Seemit size wali aisi queue kaise banayein jo threads ko intezaar karwaye?**

```text
Input   Output
3 3     put 2 took 0 waiting 0
P 2 5   put 1 took 0 waiting 0
P 1 9   put 0 took 2 waiting 0 : 5 5
T 2
```

Jagah `3` hai, to teen sacks bina ruke chadh jaate hain. Do loaders sabse purane do sacks uthate hain.

## Samasya samjho

- Trolley par ek saath kai threads so sakte hain, aur sab ek saath jaag sakte hain.
- Program ginta hai ki kaun khatam hua, to ek zyada ya ek kam thread dikh jaata hai.

> **Note:** `notifyAll` sabko jagata hai, isliye sabko dobara check karna hai.

## Hal tak pahuncho

### Example 1: do loaders aur ek sack

Do loaders khali trolley par so rahe hain. Ek porter sack rakhkar `notifyAll` karta hai, to dono jaagte hain. Wo ek ke baad ek lock lete hain. Pehle ko sack milta hai aur wo utha leta hai. Doosre ko trolley khali milti hai, aur uska test `while` hai, to wo phir so jaata hai.

**Kyun ye example?** `if` hota to doosra loader khali queue se uthane ki koshish karta.

### Brute force

Har thread queue dekhe, thoda soye aur phir dekhe. Signal nahi chahiye, par threads saikdon baar bekaar jaagte hain.

### Optimal

Ek `ArrayDeque` rakho. `put` tab tak rukta hai jab tak size `c` hai, peeche jodta hai aur `notifyAll` karta hai. `take` khali hone tak rukta hai, aage se nikalta hai aur `notifyAll` karta hai. Methods `synchronized` hain, to check aur badlav ek hi lock ke andar hote hain, aur `wait` sote waqt wo lock chhod deta hai.

## Code likho

Ek `Trolley` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * m * m) hai aur extra space O(c) hai.

Aam galti: sirf rakhte waqt signal dena; tab jagah ka intezaar karte porters ko pata hi nahi chalta.

**Ek lock, do conditions, har wait ke charon taraf loop.**
