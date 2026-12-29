Bag chat jawab save karti hai, taaki slow ya tooti hui model use na roke. Pichhle hafte Kochi ke Joseph ne poochha "Where is my bag?" aur use Hindi mein kisi ajnabi ke bag ke baare mein bataya gaya, jo Leh mein tha. Jawab sirf question ke naam se save hue the.

**`answer(msg, store, ask_model, fresh, stale)` likho.** Ek message ke liye `{"from": ..., "text": ...}` return karo.

`msg` ek dict hai. Model uske sirf ye paanch hisse dekhta hai: `question`, `lang`, `prompt` (hamare prompt ka version), `model` (kaunsa model) aur `facts` (ek dict: is passenger ke bag ke baare mein system kya jaanta hai; aam sawaalon par khaali). Baaki `id`, `at` (time seconds mein) aur `passenger` hamare log ke liye hain aur model tak kabhi nahi jaate.

**Do messages ek jawab kab baant sakte hain:** jab paanchon hisse ek jaise hon. `question` mein capitals se fark nahi padta, kitni bhi white space ek saath ho to ek space ginti hai, aur siron ki white space nahi gini jaati. `facts` mein keys ke kram se fark nahi padta; baaki har cheez se padta hai, aur number `2` text `"2"` nahi hai. Agar message sirf us cheez mein alag hai jo model dekhta hi nahi, to jawab baantna zaroori hai: airline har call ke paise deti hai.

**Kya karna hai, isi kram mein:**

1. Agar saved jawab hai jo zyada se zyada `fresh` second purana hai, to use `"from": "saved"` ke saath return karo. Model ko call mat karo.
2. Warna `ask_model(msg)` ek baar call karo. Wo text deta hai, ya `None` jab model fail ho. Text ko time `at` ke saath save karo, purane ki jagah, aur `"from": "model"` ke saath return karo.
3. Agar model fail hua aur saved jawab zyada se zyada `stale` second purana hai, to use `"from": "old"` ke saath return karo.
4. Warna `{"from": "nobody", "text": None}` return karo.

`store.get(key)` wo deta hai jo tumne is key par save kiya, ya `None`. `store.put(key, value)` save karta hai. Key text honi chahiye; value kuch bhi ho sakti hai. Store apne aap kuch nahi bhoolta. Jawab ki umar us time se ginti hai jab wo likha gaya, na ki jab aakhri baar padha gaya.
