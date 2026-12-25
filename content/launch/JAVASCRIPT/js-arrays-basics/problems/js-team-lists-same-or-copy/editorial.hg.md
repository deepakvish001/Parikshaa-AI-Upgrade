## Samasya

**Naam wali lists par commands kaise chalayein taaki shared aur alag arrays sahi behave karein?**

```text
Input       Output
2 Anu Dev   2
0           3
0           a a 2 Anu Dev
0           b b 3 Anu Dev Om
0           c c 0
2           d d 0
copy b a    e e 0
add b Om
```

Pehle sample mein add se pehle `b` ko apna array milta hai, isliye sirf `b` badhta hai.

## Samasya samjho

- `Map` mein naam ek array ka reference rakhta hai.
- Array badalna aur naam ko doosra array dena alag baatein hain.
- Output ki aakhri lines dikhati hain ki kaunse naam shared hain.

> **Note:** ek array ke do naam aliases kehlate hain.

## Hal tak pahuncho

### Example 1: same ke baad add, phir copy

Maano `a` mein `[Ravi]` hai. `same b a` wahi array `b` ke neeche rakhta hai. `add b Sam` usme push karta hai, isliye `a` mein bhi do players dikhte hain. `copy c a` dono wala naya array banata hai. Ab `add c Lal` sirf `c` badalta hai, aur `a` aur `b` mein `Ravi Sam` hi rehta hai.

**Kyun ye example?** isme ek shared array aur ek alag copy saath saath hain.

### Brute force

Arrays ko boxes ki list mein rakho aur har naam ek box number pakde. Jawab wahi aate hain, par jo kaam references pehle se karte hain wo haath se dobara banta hai.

### Optimal

Commands ko do tarah mein baanto. `add` aur `cut` maujood array ko badalte hain, isliye `push` aur `splice` use karo, jo wahin kaam karte hain aur har naam ko dikhte hain. `copy` aur `join` apne sources nahi badal sakte, isliye spread se naye arrays banao. `same` reference hi rakhta hai. `splice` hate hue items naye array mein lautata bhi hai, aur negative ya bahut bade start khud sambhalta hai.

## Code likho

Input padho, `runCommand` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * 100) hai aur extra space O(500) hai.

Aam galti: `add` mein array badal dena, jisse sharing chupchaap toot jaati hai.

**Poochho ki line array badalti hai ya sirf naam ka pointer badalti hai.**
