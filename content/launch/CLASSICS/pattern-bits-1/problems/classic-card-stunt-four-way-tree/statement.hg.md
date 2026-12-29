**`n × n` grid ka four-way tree level by level print karo.** `n` do ki power hai, aur har cell me `0` ya `1` hai.

Ek node cells ka ek square block hai; root poora grid hai.

- Agar block ke saare cells barabar hain, to node **leaf** hai, jise `0` ya `1` likhte hain.
- Warna node ko `*` likhte hain, aur block ko chaar barabar squares me kaatte hain. Uske chaar children is kram me aate hain: **top-left, top-right, bottom-left, bottom-right**.

Level 0 root hai. Har level ek line hai: uske nodes bina space ke saath saath likhe, apne parents ke kram me, aur ek parent ke children upar wale kram me.

Function `fourWay(rows)` likho (Python aur C me: `four_way`) jo upar se tree ki lines lautaye.
