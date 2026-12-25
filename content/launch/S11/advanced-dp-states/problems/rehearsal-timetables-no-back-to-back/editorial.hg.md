## Samasya

**Har evening ke actors chunne ke tareeke gino, taaki har need poori ho aur koi lagatar do baar na aaye.**

```text
Input   Output
3 3     2
1 1 2
2 1 1
```

Do evenings wala actor 1 aur 2 ya 2 aur 3 saath nahi le sakta, to wo 1 aur 3 leta hai. Bas baaki do actors ka order chunna bachta hai.

## Samasya samjho

- `size[j]` actors ek set ki tarah chune jaate hain, to evening ke andar unka order nahi gina jaata.
- Har actor ko theek `need[i]` evenings milti hain, to dono sums barabar hone chahiye.
- Aaram ka niyam sirf ek evening peeche dekhta hai.

> **Note:** Har actor ke liye ek number rakhne se lagbhag 4^30 states banti hain. Actors alag hain, par unke naam aage ke tareekon ki ginti nahi badalte.

## Hal tak pahuncho

### Example 1: do groups

Chaar actors ko do-do evenings chahiye aur pehli evening 2 leti hai: 4 me se 2, yaani 6 tareeke. Ab do actors ko ek evening chahiye aur wo aaram par hain, aur do ko do chahiye. Agli evening sirf unhi do ko le sakti hai.

**Kyun ye example?** Isse dikhta hai ki abhi aaye actors chhote group me chale gaye hain aur wahin se unhe bahar rakhna hai.

### Brute force

Evening dar evening actors ka har set aazmao aur har actor ki need yaad rakho. States 4^n ki tarah badhti hain.

### Optimal

`c1`, `c2`, `c3` rakho, yaani jinhe abhi 1, 2, 3 evenings chahiye, aur `p`, `q`, pehle do groups me se pichhli evening kitne aaye. Size `d` ke liye `a1 + a2 + a3 = d` chuno jahan `a1 ≤ c1 - p` aur `a2 ≤ c2 - q`. `C(c3, a3) · C(c2 - q, a2) · C(c1 - p, a1)` se guna karo. Agle aaram wale numbers `p = a2` aur `q = a3` hain. Bachi need evening se pata hai, to `c2` aur `c3` se `c1` tay ho jaata hai.

## Code likho

Input padho, `countTimetables` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:rehearsal-timetables-no-back-t-run]]

Time complexity O(m · n² · 10 · 10) hai aur extra space O(n²) hai.

Aam galti: kal ke actors ko galat group se ghatana. Wo aaj se pehle ek group neeche ja chuke hain.

**Ek jaise future wale logon ki ginti rakho, aur aaram wale unhi ginti ke andar yaad rakho.**
