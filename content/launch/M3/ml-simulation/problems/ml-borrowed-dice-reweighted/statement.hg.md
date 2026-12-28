Ek game club jaanna chahta hai ki **fair** dice se average mein kya hota hai, par uske saare likhe hue games **udhaar** ke dice se khele gaye the, jo loaded hain. Games dobara khelne ki zaroorat nahi: har game ko ek weight diya ja sakta hai.

Game $i$ ke liye hume do natural logs pata hain. $g_i$ uske rolls ke chance ka log hai jab dice fair hon, aur $r_i$ unke chance ka log jab dice udhaar ke hon. Jo game fair dice zyada baar banate hain, uski ginti zyada honi chahiye:

$$w_i = \frac{\exp(g_i)}{\exp(r_i)}$$

Har game ke baare mein kai cheezein likhi gayi thi, jaise uski lambai ya jeetne wale ke points. Cheez $j$ ki value game $i$ mein $v_{ji}$ hai, to fair dice ke saath uska average ye andaza hai:

$$m_j = \frac{\sum_i w_i v_{ji}}{\sum_i w_i}$$

Agar kuch hi games ke paas lagbhag saara weight ho, to andaza unhi par tika hai. **Effective number of games** isi ko naapta hai:

$$E = \frac{\left(\sum_i w_i\right)^2}{\sum_i w_i^2}$$

Weights barabar hon to $E$ games ki ginti $n$ hai; sab kuch ek hi game ke paas ho to 1.

**`fair_means(values, log_fair, log_borrowed)` likho.** `values` ka shape `(k, n)` hai: har cheez ki ek row, har game ka ek column. Dono logs lambai $n$ ke 1-D arrays hain. $k$ means ka array aur number $E$ return karo. Inputs ko mat badalna.

- Logs 0 se 5000 tak door ho sakte hain, isliye weights khud float mein shayad na samaayen. Tumhare jawab phir bhi sahi hone chahiye.
- `log_fair` mein `-inf` ho sakta hai: fair dice wo game kabhi nahi bana sakte, isliye uska weight 0 hai. Kam se kam ek entry finite hai. `log_borrowed` hamesha finite hai.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
