## Samasya

**Gaayakon aur tabla waalon ke wo bantware gino jinme har programme me dono hon.**

```text
Input   Output
3 3     25
```

Sample 1 me 3 gaayak aur 3 tabla waale hain. Ek programme se 1 bantwara, do programmes se 3 x 3 x 2 = 18, aur teen programmes se 6. Total 25.

## Samasya samjho

- Saare log alag hain, programmes ke naam nahi hain.
- Programmes zyada se zyada `min(a, b)` ho sakte hain.
- Har insaan ko jagah milni chahiye.

> **Note:** Programme bas logon ka set hai, to do poore programmes ko adla-badli karne se kuch nahi badalta.

## Hal tak pahuncho

### Example 1: do gaayak aur teen tabla waale

2 gaayak aur 3 tabla waale lo. Ek programme me sab: 1 bantwara. Do programmes me gaayakon ke 2 groups 1 tareeke se, tabla waalon ke 3 tareekon se bante hain, aur jodne ke 2 tareeke hain, yaani 6. Jawab 7.

**Kyun ye example?** Isse dikhta hai ki jodne wala factor chhod nahi sakte: uske bina sirf 4 aata.

### Brute force

a + b logon ka har bantwara banao aur har group check karo. Bantware Bell numbers ki tarah badhte hain, 15 logon par hi ek billion se zyada.

### Optimal

Programmes ki ginti k tay karo. Programmes ka gaayak wala hissa gaayakon ko k non-empty groups me baantna hai, S(a,k). Tabla wala hissa S(b,k) hai, jo alag se chuna jaata hai. Phir har gaayak group ek tabla group leta hai, k! tareekon se. Table S(n,k) = k S(n-1,k) + S(n-1,k-1) row by row banti hai; rows a aur b rakho aur k! S(a,k) S(b,k) jodo.

## Code likho

Input padho, `countLineups` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:mixed-programmes-singers-and-d-run]]

Time complexity O(max(a, b)²) hai aur extra space O(max(a, b)) hai.

Aam galti: jodne ka k! bhool jaana, ya dono ke liye ek hi row lagana.

**Dono ko alag alag baanto, phir groups ko jodo.**
