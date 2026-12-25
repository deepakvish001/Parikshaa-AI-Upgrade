## Samasya

**Zig-zag rounds me call hone wali list ke har customer ke liye uski aakhri call ka number batao.**

```text
Input     Output
4         6 2 7 4
2 1 3 1
```

Zaroorat `2 1 3 1` ho to round 1 ek call wale dono customers band karta hai. Round 2 upar jaata hai, isliye customer 3 pehle aur customer 1 baad me, to customer 1 call 6 par band hota hai.

## Samasya samjho

- Jise `v` calls chahiye wo round `v` me band hota hai.
- Odd rounds list me neeche jaate hain aur even rounds upar.
- Band ho chuke customers koi call number nahi lete.

> **Note:** Jawab lagbhag `5·10^13` tak jaate hain, to 64 bits chahiye.

## Hal tak pahuncho

### Example 1: barabar zaroorat wale do customers

Zaroorat `2 1 2` lo. Round 1 calls 1 se 3 hai aur customer 2 band hota hai. Round 2 upar jaata hai: customer 3 call 4 par aur customer 1 call 5 par band hota hai.

**Kyun ye example?** Do customers ek hi round me band hote hain aur wo round ulta chalta hai, to list me neeche wala pehle band hota hai.

### Brute force

Calls ek ek karke karo. Arab ke aas paas values aur 50000 customers par ye 5·10^13 calls hain.

### Optimal

Jawab ko do hisson me todo. Round `v` se pehle customer `j` ko `min(a[j], v - 1)` calls mil chuki hain; sorted values par ye band values ka running sum plus har khule customer ke `v - 1` hai. Round `v` me khule wahi hain jinka `a[j] ≥ v` hai. `v` odd ho to position `i` tak ke khule gino, even ho to `i` se end tak ke. Positions par Fenwick tree ye deta hai. Ek value ke saare customers ka jawab pehle do, phir unhe ek saath hatao.

## Code likho

Input padho, `closingCall` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:callbacks-down-the-list-and-up-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: har alag value par direction ek baar palatna. Jin rounds me koi band nahi hota wo bhi list palatte hain, isliye sirf `v` ki parity matter karti hai.

**Khatam hone ke time ko pehle ke poore rounds aur aakhri round ki jagah me todo.**
