## Samasya

**`L` takes ki lists gino, jahan allowed swaps se alag lists ek hi baar gini jaayen.**

```text
Input   Output
2 3 0   4
```

Do crews kuch share na karein to har list sort ho sakti hai, to film crew 1 ke takes ki ginti se tay hai. 3 takes ke liye 4 choices hain.

## Samasya samjho

- Sirf padosi swap ho sakte hain, par swaps baar-baar ho sakte hain.
- Ek crew ke do takes ek jaise hain, unhe swap karne se kuch nahi badalta.
- Equipment share karne wale crews film ke har version me apna order rakhte hain.

> **Note:** Lists gin kar divide karna nahi chalta, kyunki har film ke versions ki ginti alag hai.

## Hal tak pahuncho

### Example 1: teen crews, kuch share nahi

Crews 1, 2, 3 lo aur list 3, 2. Iske baad crew 1 nahi aa sakta: wo 2 aur 3 ko paar karke aage ja sakta, aur chhoti list 1, 3, 2 banti. Crew 2 ke baad crew 1 mana hai; 3 phir 2 ke baad bhi crew 1 mana hai kyunki wo dono ko paar kar sakta hai.

**Kyun ye example?** Ye dikhata hai ki rok ek take se zyada der tak rahti hai.

### Brute force

Saari `m^L` lists banao aur swaps se merge karo. Sirf bahut chhoti lengths par chalta hai.

### Optimal

Har film ki dictionary order me exactly ek sabse chhoti list hoti hai. List sabse chhoti tabhi hai jab koi crew `c` kisi bade crew ke right me aisa na ho ki us se aur beech ke sab se swap ho sake. To banate waqt wo crews rakho jo ise todenge. `c` jodne ke baad, jo crew `c` se equipment share karta hai, ya khud `c` hai, is take se ruk gaya, to wo allowed ho jaata hai. `c` se independent crew mana hai agar pehle mana tha ya `c` se chhota hai. Ye ek bit operation hai: `(banned | below(c)) & free(c)`. `2^m` states hain aur `L` takes me har ek par `m` moves.

## Code likho

Input padho, `countFilms` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:takes-that-can-swap-run]]

Time complexity O(L · 2^m · m) hai aur extra space O(2^m) hai.

Aam galti: Sirf aakhri take dekhna, ya ban kabhi na hatana.

**Swaps tak same objects ginne ke liye har ek ka ek chuna hua representative gino.**
