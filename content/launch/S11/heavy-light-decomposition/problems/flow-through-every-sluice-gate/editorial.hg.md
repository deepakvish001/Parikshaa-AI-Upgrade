## Samasya

**Raaste ke har gate se kram me guzarne ke baad nikalne wala flow print karo, jabki gates badle ja sakte hain.**

```text
Input        Output
5 5          6
1 1 2 2      12
-2 0 100     9
5 0 8        11
0 4 100
-3 0 100
10 0 12
2 5 3 10
2 3 5 10
1 2 1 0 50
2 1 2 10
2 5 5 1
```

5 se 3 tak gates 5, 2, 1, 3 hain aur flow 10, 12, 8, 6, 6 hota hai. Ulta raasta alag nateeja 12 deta hai.

## Samasya samjho

- Gate pehle add karta hai, phir `low` tak bharta hai, phir `high` par kaatta hai.
- Dono sire wale gates raaste par hain.
- `u` se `v` aur `v` se `u` ek jaisa nahi.

> **Note:** Girne ya bharne se jaankari kho jaati hai, isliye kisi gate ko ghata kar undo nahi kar sakte.

## Hal tak pahuncho

### Example 1: do gates jo commute nahi karte

Gate A lo: add 10, range 0 se 12. Gate B: add -5, range 0 se 100. 4 ka flow A phir B se 12, phir 7 deta hai. B phir A se 0, phir 10. A phir B milkar add 5, low 0, high 7 wala gate hai.

**Kyun ye example?** Combined gate dikhata hai ki A ki limits B ke add se khisakti hain, aur kram se nateeja badalta hai.

### Brute force

Raaste par chalkar har gate lagao. Raaste me 20000 gates ho sakte hain aur 20000 queries hain.

### Optimal

Gate ek function hai jo add se khiskata hai aur phir low aur high me clamp karta hai. Pehle f aur baad me g karna phir aisa hi function hai: add dono ka jod, low = f ke low par g, high = f ke high par g. Dono ranges na milein tab bhi ye sahi hai. To segment tree har block ka combined gate rakh sakta hai. Gates ko heavy chains se number do. Har node neeche jaane ke liye left-to-right aur upar jaane ke liye right-to-left combination rakhta hai. Query me chain blocks safar ke kram me lo aur x ko unke segment tree nodes se guzaro. Isse zyada jodne ki zaroorat nahi.

## Code likho

Input padho, `throughGates` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:flow-through-every-sluice-gate-run]]

Time complexity O(n + q log² n) hai aur extra space O(n) hai.

Aam galti: sirf ek disha rakhna, ya jodte waqt ranges ka intersection lena.

**Do operations milkar usi qism ka ek banein, to heavy chains par segment tree unhe dono dishaon me rakh sakta hai.**
