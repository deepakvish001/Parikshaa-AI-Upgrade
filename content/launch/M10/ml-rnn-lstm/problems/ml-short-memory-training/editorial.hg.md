## Samasya

**`U` ka gradient nikaalo jab slope chunk ki border paar nahi kar sakta, aur batao ki wo asli se kitna door hai.**

```text
Input       Output
1           3.918662
1 3 1 1 1   0.098247
1 0 0
0 0 1
1
1
0
1
```

Ek step ke chunks jo slope phenk dete hain, -0.131908, wo asli gradient se bhi bada hai, isliye cut wale ka sign tak galat hai.

## Samasya samjho

- Forward pass aur loss `k` par nirbhar nahi hain.
- Borders pehle step se gini jaati hain; aakhri chunk chhota ho sakta hai.
- `k` kam se kam `T` ho to gap 0 hai.

> **Note:** Asli training mein har chunk ke baad weights bhi badalte hain. Yahan wo fixed rehte hain, taaki dono gradients ki tulna ho sake.

## Hal tak pahuncho

### Example 1: teen steps, k = 2

Borders se chunks {1, 2} aur {3} bante hain. Step 2 ki galti step 1 tak pahunchti hai. Step 3 ki galti step 3 par hi rehti hai, jahan wo state h2 se fixed number ki tarah milti hai. Full gradient mein do raaste aur hain: 3 se 2 aur 3 se 1.

**Kyun ye example?** Yahan khoye hue raaste aasaani se gine jaate hain, aur step 3 dikhata hai ki border wala step phir bhi ginti mein hai.

### Brute force

`U` ki har entry ko hilao aur har chunk dobara chalao: 64 state numbers par 4,096 runs.

### Optimal

Ek baar aage chalo aur states rakho. Peeche aate hue agle step ka slope saath lo aur har chunk ke aakhri step par, us step ki apni galti jodne se pehle, use zero karo. Har step par tanh ke andar ka slope pichhli state se milkar `U` ke liye judta hai. `T` steps ke ek chunk ke saath yahi chaal full gradient deti hai. Phir sizes ki tulna karo.

## Code likho

Input padho, `cut_blame` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(N T H (D + H)) hai aur extra space O(N T H) hai.

Aam galti: Border par slope ke saath state ko bhi zero kar dena. Tab network chalte hue hi bhool jaata hai, aur loss hi doosra ho jaata hai.

**Galti ka hisaab kaato, yaaddaasht kabhi nahi.**
