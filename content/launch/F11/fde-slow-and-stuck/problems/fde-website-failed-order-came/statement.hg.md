`serve` ko theek karo: wo website se card ke orders leta hai, par website ke haar maanne ke baad koi order save nahi hona chahiye.

**Customer ne kya dekha.** "Ravivaar ko 40 logon ne order kiya aur 64 orders aaye. Website ne unse `failed` kaha tha, to unhone phir dabaya. Baad mein kisi ka order gaya hi nahi. Aur store room mein un orders ka kaagaz alag rakha mila jo hain hi nahi." Hamara program peeche ke dono systems mein se har ek ko 30 second deta hai. Website 10 rukti hai.

**`serve(desk, usual, most, save, back)` ko** ek ke baad ek request leni **chahiye**, jab tak koi na bache. Saare times poore seconds hain.

1. `desk.next()` sabse purani request deta hai, `id` aur `until` wala dict, yaani wo second jab website haar maan leti hai. Zaroorat ho to wo request ka intezaar karta hai, aur `None` deta hai jab aur koi nahi aayegi. Haari hui requests bhi line mein rehti hain. `desk.now()` abhi ka time hai.
2. Agar `until` tak `usual` se kam second bache hain to shuru mat karo: turant refuse karo.
3. Warna `desk.hold_paper(id, limit)` se kaagaz maango, aur haan ke baad `desk.hold_press(id, limit)` se machine. Dono zyada se zyada `limit` second rukte hain aur `"yes"`, `"no"` ya `"timeout"` dete hain.
4. Dono ki haan ke baad `desk.save(id)` call karo. Isme theek `save` second lagte hain, aur jawab ko website tak pahunchne mein `back` second aur. Use **`until` par ya usse pehle** pahunchna hai.
5. Isliye har `limit` sabse badi wo hai jo kadam 4 ke liye jagah chhodti hai, par `most` se zyada kabhi nahi. Agar wo `1` se kam ho to mat poochho.
6. Baaki har haal mein request ko `desk.refuse(id)` se khatam karo, aur uske liye kuch bhi alag rakha nahi rehna chahiye. `desk.undo_paper(id)` aur `desk.undo_press(id)` bina time liye hold wapas lete hain. `"timeout"` ke baad tumhe **pata nahi** ki hold hua ya nahi: use bhi undo karo. Bina hold ke undo se koi nuksaan nahi.

Aas paas ka program website, dono systems aur ghadi banta hai.
