`1` se `n` tak har `K` ke liye chambers ke tree ko areas me baanto aur paid teams ki ginti aur mouth area ka size batao.

- `n` chambers hain, aur cave ka muh chamber `1` me hai. `i = 2, ..., n` ke liye ek passage chamber `i` ko chamber `p_i` se jodta hai, to wo ek tree banate hain.
- Cave ko **survey areas** me baanta jaata hai. Har chamber theek ek area me hai, aur har area connected hai: uske kisi bhi do chambers ke beech area se bahar nikle bina chal sakte ho.
- Chamber `1` wala area **mouth area** hai. Uska size kuch bhi ho sakta hai.
- Baaki har area ko ek paid team milti hai, jo tabhi kaam karti hai jab area me **kam se kam `K`** chambers hon.

Ek tay `K` ke liye baant-vaara aise chuna jaata hai:

1. Paid teams ki ginti zyada se zyada honi chahiye.
2. Aise baant-vaaron me se, mouth area me zyada se zyada chambers hone chahiye.

**Har `K` ke dono numbers lautao.** `K` ki values ek doosre par asar nahi daalti.

`surveyAreas(n, up)` likho (Python aur C me: `survey_areas`) jo `n` pairs de.
