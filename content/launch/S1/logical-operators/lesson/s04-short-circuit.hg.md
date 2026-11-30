C++ aur Java jawab pata chalte hi jaanchna band kar dete hain:

- `A && B` me agar A false hai, to poora false hai, isliye **B jaancha hi nahi jaata**.
- `A || B` me agar A true hai, to poora true hai, isliye **B jaancha hi nahi jaata**.

Ise **short-circuit** evaluation kehte hain, aur isse aap suraksha check pehle rakh sakte ho:

```text
if (count != 0 && total / count > 50)
```

Jab `count` 0 hai, baayan hissa false hai, daayan chhoot jaata hai, aur zero se bhaag kabhi nahi hota. Dono hisse ulat do to `count` 0 hone par program crash hoga. **Guard pehle rakho.** S2 me isi trick se array padhne se pehle jaanchoge ki index uske andar hai.
