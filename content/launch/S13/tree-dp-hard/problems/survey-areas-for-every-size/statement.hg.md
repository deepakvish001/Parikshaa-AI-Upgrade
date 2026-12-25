Ek cave me `n` chambers hain. Cave ka muh chamber `1` me hai. `i = 2, ..., n` ke liye ek passage chamber `i` ko chamber `p_i` se jodta hai, to chambers ek tree banate hain.

Cave ko **survey areas** me baanta jaata hai. Har chamber theek ek area me hai, aur har area connected hai: uske kisi bhi do chambers ke beech area se bahar nikle bina chal sakte ho. Chamber `1` wala area **mouth area** hai. Uska survey students karte hain aur uska size kuch bhi ho sakta hai. Baaki har area ko ek paid team milti hai, aur paid team tabhi kaam karti hai jab uske area me **kam se kam `K`** chambers hon.

Ek tay `K` ke liye baant-vaara aise chuna jaata hai:

1. Paid teams ki ginti zyada se zyada honi chahiye.
2. Utni paid teams wale baant-vaaron me se, mouth area me zyada se zyada chambers hone chahiye.

**`1` se `n` tak har `K` ke liye paid teams ki ginti aur mouth area ke chambers ki ginti nikalo.** `K` ki values ek doosre par asar nahi daalti.

Function `surveyAreas(n, up)` likho (Python aur C me: `survey_areas`) jo `n` pairs de.
