## Samasya

**Aisa order kaise banayen jise koi badal na sake, duplicates pakden, aur departments priority se serve karen?**

```text
Input               Output
6                   OK
s 5 OPD 2 100 200   OK
s 9 WARD 1 50       DUP
s 5 OPD 2 100 200   WARD 9 50
peek                WARD 9 50
serve               OPD 5 300
serve
```

Pehle order ka total theek 300 hai, to allowed hai. Teesre mein same patient, department aur doses hain, to duplicate hai. `WARD` `OPD` se pehle declare hai, isliye patient 9 pehle serve hota hai.

## Samasya samjho

- Record andar tak immutable nahi hota: uske array field mein abhi bhi likha ja sakta hai.
- `DUP` ke liye sirf waiting orders gine jaate hain.
- Bad order kabhi store nahi hota.

> **Note:** `main` jaan boojh kar arrays par likhta hai, to copy na ho to baad ke totals mein dikhta hai.

## Hal tak pahuncho

### Example 1: ek buffer, do orders

Patient 8 ko doses 40 aur 60 ke saath submit karo. Record unhe clone karta hai, to caller apne buffer mein ones bhar de tab bhi total 100 rehta hai. Wahi numbers phir submit karo: naya record, apna array, data se equal, to `DUP`. `serve` ke baad wahi submit `OK` hai.

**Kyun ye example?** isme copy aur content equality dono chahiye.

### Brute force

Ek list rakho aur har naye order ko saare waiting orders se compare karo. Hazaron waiting hon to lagbhag ek arab comparisons.

### Optimal

Compact constructor values check karta hai aur `doses = doses.clone()` likhta hai; accessor ek aur clone deta hai. `equals` `Arrays.equals` aur `hashCode` `Arrays.hashCode` use karta hai, to `HashSet` duplicate turant pakadta hai. `EnumMap` har department ki ek `ArrayDeque` rakhta hai aur declaration order mein chalta hai, to `peek` pehli non-empty queue leta hai. `serve` use poll karta hai aur order set se hatata hai.

## Code likho

Ek `Pharmacy` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * k) hai aur extra space O(q * k) hai.

Aam galti: array ke liye record ke apne `equals` par bharosa karna, jisse koi duplicate kabhi nahi milta.

**Record mein array ho to andar copy, bahar copy, aur data compare karo.**
