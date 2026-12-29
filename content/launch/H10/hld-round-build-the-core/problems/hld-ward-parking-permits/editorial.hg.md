## Samasya

**Permits do, check karo aur cancel karo, taaki store ka koi fail ya dohrayi hui request galat permit na banaye.**

```text
Input                Output
10                   no answer
lost                 P1
issue 3 r1 KA5 10    already P1
issue 3 r1 KA5 10    no answer
issue 4 r2 KA5 30    P2
down                 P2
issue 5 r3 KA8 2     none
issue 5 r3 KA8 2     P3
check 6 KA8
check 7 KA8
issue 13 r2 KA5 30
```

`r1` save hai bhale jawab kho gaya, isliye dohrane par `P1` milta hai. `r3` pehli baar save nahi hua, isliye use `P2` milta hai, aur beech ka koi number nahi chhootta. `P2` din 7 par khatam hota hai, aur `P1` din 13 par, tab `r2` ko `P3` mil sakta hai.

## Samasya samjho

- Service object ek hi call tak jeeta hai; yaaddasht sirf store hai.
- `no answer` app ko nahi batata ki permit bana ya nahi.
- Key se padhe jaane wale store me poochne ke har tareeke ki ek key chahiye: request se, plate se, permit se.

> **Note:** Permit ka ant tab `now` se milaya jaata hai jab koi poochta hai. Purane permits hatane ke liye koi job nahi chahiye.

## Hal tak pahuncho

### Example 1: beech me ek fail

Maano number apne alag write me save hota. `last` 1 ho jaata hai, phir permit ka write fail hota hai. Dohrane par 2 milta hai: `P1` kabhi bana hi nahi, aur ward ke register me ek khaali jagah hai.

**Kyun ye example?** Sab kuch ek write me ho to fail ke baad sirf do haalat bachti hain: sab ya kuch nahi. Dohrana dono me sahi hai.

### Brute force

Permits ki ek list rakho aur har call par poori dekho. 4000 calls me ek call 4000 tak permits dekhti hai, aur asli store ko sab padhne padte.

### Optimal

Pehle request ki key padho; mil gayi to baat khatam. Phir plate se sabse naye permit tak jao aur uska ant `now` se milao. Tabhi agla number lo, aur number, permit, plate aur request ek hi dict me likho. Ye zyada se zyada 4 reads aur 1 write hai.

## Code likho

Ek `PermitService` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) per call hai aur extra space O(q) hai.

Aam galti: Request id ko permit ke baad alag se save karna, "saaf rakhne ke liye". Dono ke beech fail ho to aisa permit banta hai jise uski apni request nahi jaanti, aur dohrane par `already` sunai deta hai.

**Jawab ko usi write me save karo jisme wo cheez hai jiske baare me jawab hai.**
