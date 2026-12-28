## Samasya

**Khud ko chhod kar nikale gaye averages se har chhupa kharch wapas nikalo, aur jo table se tay nahi hote unhe alag batao.**

```text
Input            Output
1                10.000000 20.000000 30.000000 60.000000 30.000000
5 1
3 3 4 4 4
25 20 40 30 40
```

Areas se sum 30 aur 120 milte hain aur average 30, phir har shown number ek kharch deta hai: 10, 20, 30, 60, 30.

## Samasya samjho

- Average $A$ diya nahi gaya; use table se hi nikalna hai.
- Area mein akela customer theek $A$ dikhata hai.
- Ek akela customer pata chal sakta hai, do ya zyada nahi.

> **Note:** Model yahi kaam bina algebra ke kar leta hai. Wo seekhta hai "is area mein chhota number, bada kharch", training mein chamakta hai aur naye customers par fail hota hai.

## Hal tak pahuncho

### Example 1: ek area haath se

Ek area mein do customers, m = 1, shown 6 aur 4. Yahan 2 se divide hua hai, isliye total 10 guna 2 = 20 hai. Isme sum ek baar aur A do baar hai: S + 2A = 20. Saare customers isi area mein hain, isliye S = 2A, aur A = 5, S = 10. Kharch 10 + 5 - 12 = 3 aur 10 + 5 - 8 = 7 hain.

**Kyun ye example?** Bada shown number chhote kharch ka hai.

### Brute force

Saare n kharch anjaan maano aur n equations hal karo. Isme lagbhag n cube steps lagte hain, 30,000 rows par namumkin.

### Optimal

Maan lo $D_c = n_c - 1 + m$ aur $E_c$ area ke shown numbers ka sum hai. Uski rows jodne par $D_c E_c = (n_c - 1) S_c + n_c m A$ milta hai, isliye $A$ se $S_c$ mil jaata hai. Akela customer ho to uska shown number hi $A$ hai. Na ho to saare $S_c$ ko $\sum S_c = nA$ mein rakho aur $A$ nikalo. Phir $y_i = S_c + mA - D_c e_i$. Akele customer ko $nA$ ka bacha hissa milta hai; kai bachen to sirf unka sum tay hai.

## Code likho

Input padho, `read_back` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: Shown numbers ke average ko $A$ maan lena. Alag alag size ke areas ise tod dete hain.

**Row ko uske apne average se hatana use chhupata nahi, use minus nishaan ke saath likh deta hai.**
