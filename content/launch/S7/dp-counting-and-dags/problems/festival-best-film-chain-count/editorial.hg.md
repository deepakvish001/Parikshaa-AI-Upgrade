## Samasya

**Judi hui films ki chain par scores ka sabse bada jod batao, aur use paane wali chains gino.**

```text
Input     Output
4 4       7 4
0 5 5 2
1 2
1 3
2 4
3 4
```

Film 1 ka score 0 hai, to plans 2-4 aur 1-2-4 ki value ek hi 7 hai, aur 3-4 aur 1-3-4 ki bhi. Kul 4.

## Samasya samjho

- Link one-way hai aur links me circle nahi.
- Plan sirf ek film ka bhi ho sakta hai.
- Do plans alag hain jab unki films ki list alag ho.

> **Note:** Zero score hi ginti ko tricky banate hain: aage zero wali film jodne se usi value ka naya plan banta hai.

## Hal tak pahuncho

### Example 1: negative shuruaat

Scores -3, 4, 4 lo aur links 1 2 aur 2 3. Film 2, film 1 ko nahi leti, kyunki -3 naye shuru se bura hai. Film 3, film 2 ko leti hai aur 8 tak pahunchti hai. 8 value wala sirf ek plan hai: films 2 aur 3.

**Kyun ye example?** Isse dikhta hai ki plan links ke beech se shuru ho sakta hai, aur kharab shuruaat chhod di jaati hai.

### Brute force

Har film se har plan banao aur best value uski ginti ke saath rakho. Films ki seedhi me har kadam par do choices hain, to plans ki ginti baar-baar double hoti hai.

### Optimal

Har film ke liye `before` rakho, uske aage lagne wali best value, aur `ways`, use paane ke tareeke. Shuru me ye 0 hai, 1 tareeke se, yaani naya shuru karna. Topological order me har judi film ko `before + score` offer karo: badi value badal deti hai, barabar value apne tareeke jodti hai. Aakhir me har film ka best plan `before + score` hai; sabse bada lo aur us value wali saari films ke tareeke jodo.

## Code likho

Input padho, `bestPlans` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:festival-best-film-chain-count-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: `ways` ko 0 se shuru karna, ya incoming value bhi 0 ho to naye shuru wala plan kho dena.

**Naya shuru karna bas ek aur pichhla node hai, value 0 aur ek tareeka.**
