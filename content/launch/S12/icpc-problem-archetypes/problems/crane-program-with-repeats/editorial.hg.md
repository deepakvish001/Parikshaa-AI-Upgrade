## Samasya

**Program chalaye bina crane ka rectangle aur t drives ke baad ka cell nikaalo.**

```text
Input     Output
F3(FFR)   0 2 0 3
3         0 0
0         1 3
4         2 1
7
```

Pehli drive ke baad crane teen baar repeat karti hai: do drives aur ek right turn. Wo x me 0 se 2 aur y me 0 se 3 tak jaati hai.

## Samasya samjho

- Turns drives me nahi ginte.
- Shuru wala cell rectangle me hai.
- Har repeat me k kam se kam 2 hai, to drives wale repeats zyada se zyada 50 deep hote hain.

> **Note:** (0, 0) se north ki taraf chala tukda drives, shift, turn aur rectangle se poora bayaan hota hai.

## Hal tak pahuncho

### Example 1: ghoomne wala repeat

`4(FR)` lo. Ek copy 1 north jaakar right ghoomti hai. Chaar copies ek unit square chalkar wapas aati hain, to rectangle dono directions me 0 se 1 hai. Paanchvi copy kuch naya nahi jodti.

**Kyun ye example?** Isse ghoomne wali body ka period dikhta hai.

### Brute force

Program ko drive dar drive chalao. 10^15 drives tak ye kabhi khatam nahi hota.

### Optimal

Tukde A aur B ko jodne ke liye B ka shift aur rectangle A ke turn se ghumao, A ke cell se khiskao, aur turns jodo. `k(body)` ke liye: agar body nahi ghoomti, to har copy pichhli ko same shift se khiskana hai, to pehli aur aakhri copy rectangle de deti hain. Agar ghoomti hai, to 2 ya 4 copies crane ko pehli heading ke saath wapas laati hain, to zyada se zyada 4 copies jodo aur k ko period se ghatao. Har level par har prefix ka summary rakho. Query me binary search se drive t wala tukda dhoondho, pehle wale tukde paar karo, repeat ki poori copies constant time me skip karo, aur andar jao.

## Code likho

Input padho, `craneProgram` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:crane-program-with-repeats-run]]

Time complexity O(n + q · D · log n), D is the depth of repeats, at most 50 where drives exist hai aur extra space O(n) hai.

Aam galti: ghoomne wali body me sirf pehli aur aakhri copy lena, ya bhoolna ki saari k copies crane ko ghumati hain.

**Aise tukde banao jo jud sakein, to unhe chalana hi nahi padta.**
