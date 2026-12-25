## Samasya

**Plates ko theek-theek cover karo, lambai `L` tak ke kam se kam hisson se.**

```text
Input     Output
4 2       3
1 2 2 1
```

Plate 2 ko plate 1 se ek bolt zyada chahiye, to wahan doosra sweep shuru hota hai. Pehla sweep do plates ke baad khatam hona hi hai, to plate 3 se teesra shuru hota hai.

## Samasya samjho

- Sweep lambai `L` tak ka ek segment hai.
- Har plate theek `a_i` baar cover honi chahiye.
- 0 bolts wali plate har sweep ko rok deti hai.

> **Note:** Lambai ki limit na ho to jawab saare chadhaav ka sum hai. Limit ki wajah se lambe flat hisse mehenge ho jaate hain.

## Hal tak pahuncho

### Example 1: sahi sweep rokna

`L = 3` aur zaroorat 1 2 1 1 lo. Sweep A plate 1 se aur B plate 2 se shuru hota hai. Plate 3 ko ek chahiye, to ek rokna hoga. A roko to B plate 4 bhi cover karta hai: 2 sweeps. B roko to A ki lambai khatam ho jaati hai aur plate 4 ko naya chahiye: 3 sweeps.

**Kyun ye example?** Plate 3 par dono choice barabar lagti hain, par sahi sirf ek hai.

### Brute force

Har tareeka try karo ki kaunse khule sweeps aage badhen. States bahut tez badhte hain.

### Optimal

Left se right chalo. Khule sweeps ko queue me rakho, purane aage, start plate ke hisaab se group karke. Pehle wo groups hatao jinki lambai `L` ho chuki hai. Plate ki zaroorat se zyada sweeps khule hon to queue ke aage se roko: unki lambai sabse kam bachi hai, to chhota sweep kam se kam utna hi kaam ka hai. Kam khule hon to farak jitna naya group jodo aur jawab me bhi jodo. Har group ek baar aata aur ek baar jaata hai.

## Code likho

Input padho, `fewestSweeps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:bolt-arm-short-sweeps-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: stack ki tarah sabse naye sweeps rokna. Simple tests pass hote hain par lambai barbaad hoti hai.

**Jab kuch chhodna pade, to jo pehle khatam hone wala hai use chhodo.**
