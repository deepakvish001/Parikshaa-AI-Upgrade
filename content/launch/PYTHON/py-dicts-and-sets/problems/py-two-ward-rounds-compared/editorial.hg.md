## Samasya

**Patient IDs ki do lists se batao kaun kisi mein hai, kaun dono mein, kaun sirf pehli mein, aur kaun sirf ek mein.**

```text
Input        Output
3 P4 P9 P4   any: P10 P4 P9
2 P9 P10     both: P9
             morning: P4
             once: P10 P4
```

Morning set P4 aur P9 hai, evening set P9 aur P10. Milakar teen patients hain. Sirf P9 dono mein hai, sirf P4 morning-only hai, aur P4 aur P10 ek hi baar dikhe.

## Samasya samjho

- List mein patient do baar aa sakta hai, par jawab mein har patient ek hi baar.
- Morning-only ek taraf dekhta hai; "sirf ek round" dono taraf.

> **Note:** do sides ka order sirf `-` mein fark daalta hai.

## Hal tak pahuncho

### Example 1: teen beds wala ward

Maan lo morning list `A B C` hai aur evening list `C D`. Union `A B C D` hai. Intersection `C` hai. Morning minus evening `A B` hai. Symmetric difference `A B D` hai: dono ka saanjha hissa chhodkar sab.

**Kyun ye example?** chaaron jawab alag alag aate hain.

### Brute force

Har ID ko doosri list mein `in` se dhoondo. List har baar shuru se padhi jaati hai, to dono taraf 30000 IDs par karodon comparisons lagte hain, time limit se bahut zyada.

### Optimal

Har list ko ek baar set banao. Isse repeats bhi hat jaate hain. Set value ko hash se dhoondta hai, to har operator sets par bas ek baar chalta hai. `|` dono ko jodta hai, `&` saanjhi values rakhta hai, `-` pehle se doosre ko hataata hai, aur `^` sirf ek mein wali values rakhta hai. Program print se pehle sort karta hai, kyunki set ka apna koi order nahi hota.

## Code likho

Input padho, `compare_rounds` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((n + m) log(n + m)) hai aur extra space O(n + m) hai.

Aam galti: "sirf ek round" ke liye `a - b` likhna aur sirf evening wale patients kho dena.

**Do groups ke chaar sawaal, chaar set operators.**
