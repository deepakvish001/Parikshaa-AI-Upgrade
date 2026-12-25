## Samasya

**Kaunsa template kisi bhi shape aur type ki table rakhta hai, aur use flip aur multiply kar sakta hai?**

```text
Input      Output
6          35 3
Q 0 0 2    0 0
Q 0 1 3    0 0
P 0 0 10   done
P 1 0 5
P 1 1 1
COST
```

Sirf scene 0 ko props chahiye: pehle do ke 2 aur 3. Uska kharcha shop 0 par 35 aur shop 1 par 3 hai, aur baaki do rows zero hain.

## Samasya samjho

- Teeno tables ki shape alag hai, aur `S` mein strings hain.
- `flip` type badal deta hai: 3 by 4 ban jaata hai 4 by 3.
- Kharcha 4 guna 10^12 tak ja sakta hai, isliye wahan `T` `long long` hai.

> **Note:** sirf wahi functions bante hain jo sach mein use hote hain, isliye `Grid<string, 2, 3>` theek hai jabki strings multiply nahi hoti.

## Hal tak pahuncho

### Example 1: product ka ek cell

Maano `a` 2 by 2 hai jiski rows (1, 2) aur (3, 4) hain, aur `b` 2 by 1 hai jisme 5 aur 6 hain. Row 0 deti hai 1*5 + 2*6 = 17. Row 1 phir zero se shuru hoti hai aur deti hai 3*5 + 4*6 = 39. Result 2 by 1 hai.

**Kyun ye example?** har cell baayi table ki ek row aur daayi table ke ek column se banta hai, naye sum ke saath.

### Brute force

`Grid34`, `Grid42`, `Grid32` wagairah haath se likho. Sab mein loops wahi hain, bas numbers alag, aur har fix har copy mein karna padta hai.

### Optimal

`R` aur `C` ko template parameters banao aur `T cell[R][C]{}` rakho, jahan braces har cell ko `T{}` karte hain. `flip` `Grid<T, C, R>` lautata hai. `operator*` khud `K` par template hai aur `Grid<T, C, K>` leta hai, isliye galat shapes compiler mana kar deta hai. Sum ka type `T` hai.

## Code likho

Ek `Grid` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * R * C * K) hai aur extra space O(R * C) hai.

Aam galti: sum ko `int` mein rakhna, jisse bade kharche galat aate hain jabki table `long long` hai.

**Sizes ko type mein daalo, aur shapes compiler khud check karega.**
