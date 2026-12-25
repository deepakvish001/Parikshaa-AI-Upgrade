Diwali wale match me ek stand ki bheed card stunt karti hai. Stand `n × n` seats ka square hai, jahan `n` do ki power hai, aur har seat par ek card hai: `0` (neela) ya `1` (naarangi).

Stand ko **four-way tree** se bataya jaata hai. Ek node seats ka ek square block hai; root poora stand hai.

- Agar block ke saare cards barabar hain, to node **leaf** hai, jise `0` ya `1` likhte hain.
- Warna node ko `*` likhte hain, aur block ko chaar barabar squares me kaatte hain. Uske chaar children is kram me aate hain: **top-left, top-right, bottom-left, bottom-right**.

**Tree ko level by level print karo.** Level 0 root hai. Har level ek line hai: uske nodes bina space ke saath saath likhe, apne parents ke kram me, aur ek parent ke children upar wale kram me.

Function `fourWay(rows)` likho (Python aur C me: `four_way`) jo upar se tree ki lines lautaye.
