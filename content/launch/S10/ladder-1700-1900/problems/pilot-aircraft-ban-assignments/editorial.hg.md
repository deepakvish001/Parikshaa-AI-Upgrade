## Samasya

**Pilots ko aircraft dene ke wo one-to-one tareeke gino jo har banned pair se bachein.**

```text
Input   Output
3 4     1
1 1
1 2
2 2
3 3
```

Sample 1 me chaaron bans ke baad aircraft ka sirf ek order bachta hai.

## Samasya samjho

- Har pilot ek aircraft leta hai, har aircraft ek pilot ko milta hai.
- Ban pilot aur aircraft ke beech ek edge hai.
- Degree 2 tak hai, to har connected hissa path ya cycle hai.

> **Note:** Jin bans me pilot ya aircraft common ho wo saath toote hi nahi ja sakte, to unki ginti zero hai.

## Hal tak pahuncho

### Example 1: bans ka ek square

`n = 3` lo aur pilot 1 aur 2 ko aircraft 1 aur 2 se ban karo. Ye 4 bans ka cycle hai. Ek ban ke 4 sets hain aur na chhoone wale do bans ke 2 sets. To jawab `6 - 4·2 + 2·1 = 0` hai: pilot 1 aur 2 dono ko aircraft 3 chahiye hoga.

**Kyun ye example?** Isse dikhta hai ki cycle me same length ke path se kam na-chhoone wale sets hote hain.

### Brute force

Saare `n!` orders aazmao. 10 se zyada pilots par ye bahut slow hai.

### Optimal

Todne ke liye `j` bans chuno jinka koi sira common na ho, phir baaki `n - j` pilots ko `(n - j)!` tareekon se rakho. Signs alternate karo. `r_j` ke liye har path par chalo aur do lists rakho, aakhri ban chuna ya nahi, jo pehle hisson ki lists se banti hain. Cycle me ek ban chhodkar `e - 1` ka path solve karo, ya use lekar `e - 3` ka.

## Code likho

Input padho, `countAssignments` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:pilot-aircraft-ban-assignments-run]]

Time complexity O(n · m) hai aur extra space O(n + m) hai.

Aam galti: Cycle ko path maan lena, jisse common pilot wale do bans chun liye jaate hain.

**Degree chhoti ho to ban graph itna simple hai ki matchings seedhe gini ja sakti hain.**
