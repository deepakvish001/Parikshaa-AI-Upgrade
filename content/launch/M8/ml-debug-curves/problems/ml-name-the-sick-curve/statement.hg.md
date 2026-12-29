Us code mein **bug dhoondho** jo har training run ko uske loss curve se health ka naam deta hai.

`L` 2-D array hai: har run ki ek row, har step ka ek column; $L_{i,j}$ run $i$ ka step $j$ par loss hai, 1 se gina hua. Log mein `inf` ho sakta hai, ya `nan` jahan loss nikal hi nahi saka; uske baad aam numbers dobara aa sakte hain.

**`read_board(L, limit, jump, share)` ko aise kaam karna chahiye.** Har run ko **pehla** fit hone wala naam milta hai:

1. `blown`: koi loss `limit` se upar (`inf` hai), ya `nan` hai. Step pehla aisa step hai.
2. `spiky`: koi loss ek step pehle wale se `jump` guna se zyada hai, $L_{i,j} > \text{jump} \cdot L_{i,j-1}$. Step pehla aisa $j$ hai.
3. `flat`: run ka sabse kam loss bhi $(1 - \text{share}) \cdot L_{i,1}$ se upar hai. Step 0.
4. `ok`: baaki sab. Step 0.

Names ki list aur steps ki list return karo, har run ki ek entry. `L` ko mat badalna.

**Log kya dekhte hain.** Limit ke upar jaane wale runs pakde jaate hain, spiky aur flat runs ko sahi naam milte hain. Lekin board ne ek aise model ko `ok` bola jiske weights bekaar the, aur wo ship ho gaya.

**Dhoondho kya galat hai aur `read_board` theek karo.**
