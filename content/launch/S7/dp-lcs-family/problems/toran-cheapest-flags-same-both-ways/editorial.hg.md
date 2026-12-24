## Samasya

**Sabse kam total daam me flags jodo taaki toran dono taraf ek jaisa padha jaaye.**

```text
Input                                                 Output
1 5 2 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1   2
abca
```

abca me dono a flags match hain, aur colour b mehenga hai, daam 5. Isliye b beech me akela rehta hai aur sirf c ko jodidaar milta hai, 2 me.

## Samasya samjho

- Sirf flags jodte ho; hataate ya khiskaate nahi.
- Naye flag ka daam uske colour ka daam hai.
- Pehle se mirrored toran ka daam 0 hai.

> **Note:** Sirf sabse kam flags ginna kaafi nahi, kyunki colours ke daam alag hain.

## Hal tak pahuncho

### Example 1: alag colour wale do sire

p ka daam 4 aur q ka 1 maano, toran `ppq`. Sire p aur q alag hain. q ko jodidaar dene me 1 lagta hai aur `pp` bachta hai, jo pehle se mirrored hai. p ko jodidaar dene me 4 lagta hai aur `pq` bachta hai, jo aur paisa maangta hai. Jawab 1, aur toran `qppq`.

**Kyun ye example?** Isme siron ki dono choices dikhti hain, aur baaki toran usi tareeke se solve hota hai.

### Brute force

Har step par dono choices aazmao, bina kuch yaad rakhe. Wahi hissa baar baar solve hota hai, worst case me karib 2^1500 baar.

### Optimal

`f(i, j)` ko `i` se `j` tak ke flags ka sabse sasta daam maano. Sire match hon to wo `f(i+1, j-1)` hai. Nahi to ek sire ka jodidaar jodo: `price[s[i]] + f(i+1, j)` ya `price[s[j]] + f(i, j-1)`, aur sasta lo. Ek flag wale hisse ka daam 0 hai. `i` ko daayein se baayein chalao; tab `j` par ek array kaafi hai, bas `f(i+1, j-1)` ki purani value alag bacha lo.

## Code likho

Input padho, `cheapestMirror` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:toran-cheapest-flags-same-both-run]]

Time complexity O(n²) hai aur extra space O(n) hai.

Aam galti: har baar turant saste sire wala colour jod dena. Abhi ka sasta step baad me mehenge flags laga sakta hai.

**Dono sire ek choice dete hain; har ek ke liye chhota hissa solve karke compare karo.**
