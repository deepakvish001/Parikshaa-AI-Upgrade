Hostel mess kitchen mein `w` cooks ki fixed team hai. Orders aate hain aur ek line mein tab tak wait karte hain jab tak koi cook free na ho. Har order par naya cook rakhna mana hai.

**Class `KitchenCrew` likho**, kisi bane banaye executor ya pool ke bina.

- `new KitchenCrew(w)` apne theek `w` threads start karta hai.
- `void submit(Runnable job)` job ko line ke ant mein daalta hai aur **turant** laut aata hai. Wo job khud kabhi nahi chalata.
- Free cook sabse der se wait karti job uthata hai aur chalata hai. Ek saath `w` jobs tak chalti hain.
- Job `RuntimeException` throw kar sakti hai (khana jal gaya). Cook ko agli job par lagna hai.
- `void close()` aakhri `submit` ke baad ek baar call hota hai. Line mein padi har job phir bhi chalni chahiye. `close()` tabhi laute jab saari jobs khatam ho jaayein, aur phir cook threads khatam ho jaate hain.

Class ke aas paas ka program likha hua hai. Kuch jobs ek doosre ka wait karti hain, to kam cooks wali team pakdi jaati hai.
