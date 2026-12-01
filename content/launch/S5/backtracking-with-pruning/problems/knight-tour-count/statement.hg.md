Sports day par Class 7 ke bachche school ground par chalk se squares ka ek board banate hain, ek game ke liye jiska naam hai **Ghoda Daud**. Kuch squares par paani bhara hai: paani `#` hai, sookha square `.` hai.

Arjun ek sookhe square par khada hai. Wo chess ke ghode (knight) ki tarah koodta hai: ek direction me do squares aur phir ek square side me, ek "L". Ek square se aisi zyada se zyada 8 chhalaangein hoti hain. Chhalaang paani ke upar se guzar sakti hai; use bas board ke andar ek sookhe square par utarna hai.

Ek **tour** chhalaangon ka ek silsila hai jo Arjun ke square se shuru hota hai aur **har sookhe square par theek ek baar** utarta hai. Wo kisi bhi square par khatam ho sakta hai. **Har board ke liye print karo ki kitne tours hain.** Do tours tab alag hain jab kisi step par wo alag squares par utarte hain. Agar board par sirf start square hai, to theek 1 tour hai (koi chhalaang nahi). Agar koi tour nahi hai, to `0` print karo.

Ek recursive function `countTours(r, c, left)` likho (Python aur C me: `count_tours`):

- knight row `r`, column `c` par khada hai; ab tak ke raaste ka har square visited mark hai;
- `left` sookhe squares abhi unvisited hain;
- ye un sabko, har ek ko theek ek baar, visit karne ke tareekon ki ginti lautata hai.

Square par koodte waqt use mark karo aur wapas aate waqt unmark karo. Yahan seedha search bahut slow hai: jaldi ruk jao jab koi unvisited sookha square aisa ho jiske ek chhalaang door koi unvisited sookha square na ho aur wo bacha hua aakhri square na ho (aise square me sirf knight se ghusa ja sakta hai aur phir kabhi nikla nahi ja sakta).

Tests ka har board aisa chuna gaya hai ki is check waala search zyada se zyada `3 · 10^5` calls kare. Raaste me zyada se zyada 36 squares hain, to recursion zyada se zyada 37 calls gehri hai.
