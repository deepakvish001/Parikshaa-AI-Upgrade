`n` ghantiyon ko set karne ke wo tareeke gino jinse doosre number par chalne wala jeete.

- Meera ghanti `i` ko setting `A` (`a[i]` strikes baaki) ya `B` (`b[i]`) par rakhti hai.
- Phir Kabir aur Meera baari baari chalte hain, **Kabir pehle**. Ek turn me ek ghanti ke **ek ya zyada** strikes hataate hain.
- Jo sabse aakhri strike hataata hai wo **jeetta** hai. Dono sabse achha khelte hain.

**Meera ke jeetne wali settings gino**, modulo `1000000007`, aur **sabse chhoti aisi setting batao**: `n` letters ki string, ghanti 1 se compare, `A`, `B` se pehle. Kisi ghanti ka letter alag ho to setting alag, chahe `a[i] = b[i]` ho.

Function `setBells(n, a, b)` likho (Python aur C me: `set_bells`).
