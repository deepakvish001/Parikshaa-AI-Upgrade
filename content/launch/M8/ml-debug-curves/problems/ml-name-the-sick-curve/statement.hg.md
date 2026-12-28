Ek lab aise models train karti hai jo photo dekh kar batate hain ki aam kitna paka hai. Har raat kai runs saath chalte hain, aur subah ek board har run ko ek naam deta hai. Board ek junior engineer ne likha hai, aur tum uska review kar rahe ho.

`L` 2-D array hai: har run ki ek row, har step ka ek column, aur $L_{i,j}$ run $i$ ka step $j$ par loss hai. Steps 1 se gine jaate hain. Log mein `inf` ho sakta hai, ya `nan` jahan loss nikal hi nahi paaya; aisi value ke baad phir se aam numbers aa sakte hain. `read_board(L, limit, jump, share)` ko ye **karna chahiye**. Har run ko is list ka **pehla** naam milta hai jo us par baithe:

1. `blown`: koi loss `limit` se upar hai (`inf` upar hai), ya `nan` hai. Iska step aisa pehla step hai.
2. `spiky`: koi loss ek step pehle ke loss ke `jump` guna se zyada hai, $L_{i,j} > \text{jump} \cdot L_{i,j-1}$. Iska step aisa pehla $j$ hai.
3. `flat`: run ka sabse kam loss ab bhi $(1 - \text{share}) \cdot L_{i,1}$ se upar hai. Iska step 0 hai.
4. `ok`: baaki sab. Iska step 0 hai.

Names ki list aur steps ki list return karo, har run ke liye ek entry. `L` ko mat badalna.

**Logon ko kya dikhta hai.** Jo runs limit ke upar chadhte hain wo pakde jaate hain, aur spiky aur flat runs ko bhi sahi naam milte hain. Par aaj subah board ne ek aise mango model ko `ok` kaha jiske weights bekaar the, aur team ne use phone app par daal diya.

Program chalta hai. **Galti dhoondo aur `read_board` ko theek karo.**
