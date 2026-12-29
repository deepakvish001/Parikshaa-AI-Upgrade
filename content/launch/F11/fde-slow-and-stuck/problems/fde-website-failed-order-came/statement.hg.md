Ek card printer saade shaadi ke cards ek website par bechta hai, jo koi doosri company chalati hai. Koi Order dabata hai to website hamare program ko call karti hai aur rukti hai. Kuch second tak jawab na aaye to wo customer se kehti hai "failed, please try again" aur sunna band kar deti hai.

**Customer ne kya dekha.** "Ravivaar shaam 40 logon ne order kiya aur 64 orders aaye. Website ne unse `failed` kaha tha, to unhone phir dabaya. Baad mein kisi ka order gaya hi nahi, jabki hamara kuch bhi band nahi tha. Aur somvaar ko store room mein un orders ka kaagaz alag rakha mila jo hain hi nahi." Hamara program peeche ke dono systems mein se har ek ko 30 second deta hai. Website 10 rukti hai.

**`serve(desk, usual, most, save, back)` ko** ek ke baad ek request leni **chahiye**, jab tak koi na bache. Saare times poore seconds hain.

- `desk.next()` sabse purani request deta hai, `id` aur `until` wala dict, jahan `until` wo second hai jab website haar maan leti hai. Zaroorat ho to wo request ka intezaar karta hai, aur `None` deta hai jab aur koi nahi aayegi. Jin requests ki website haar maan chuki hai wo bhi line mein rehti hain. `desk.now()` abhi ka time hai.
- Agar `until` tak `usual` se kam second bache hain to shuru mat karo: turant refuse karo, kyunki agli ke paas shayad abhi time ho.
- Warna `desk.hold_paper(id, limit)` se kaagaz maango, aur haan ke baad `desk.hold_press(id, limit)` se machine. Dono zyada se zyada `limit` second rukte hain aur `"yes"`, `"no"` ya `"timeout"` dete hain.
- Dono ki haan ke baad `desk.save(id)` call karo. Isme theek `save` second lagte hain, aur jawab ko website tak pahunchne mein `back` second aur. Use **`until` par ya usse pehle** pahunchna hai. Isliye har `limit` sabse badi wo hai jo iske liye jagah chhodti hai, par `most` se zyada kabhi nahi. Agar wo `1` se kam ho to mat poochho.
- Baaki har haal mein request `desk.refuse(id)` par khatam hoti hai, aur uske liye kuch bhi alag rakha nahi rehna chahiye. `desk.undo_paper(id)` aur `desk.undo_press(id)` hold wapas lete hain; inme time nahi lagta. `"timeout"` ke baad tumhe **pata nahi** ki hold hua ya nahi: use bhi undo karo. Bina hold ke undo se koi nuksaan nahi.

Program chalta hai. **`serve` ko theek karo.** Uske aas paas ka program website, dono systems aur ghadi banta hai.
