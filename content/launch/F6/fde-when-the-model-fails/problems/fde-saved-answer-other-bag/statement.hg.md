Model ke jawab save karo aur dobara istemaal karo, par sirf un messages ke liye jo sach mein ek jaise hain.

Airline ki bag chat jawab sirf question ke naam se save karti thi. Ek passenger ne poochha "Where is my bag?" aur use Hindi mein kisi ajnabi ke bag ke baare mein bataya gaya.

**`answer(msg, store, ask_model, fresh, stale)` likho.** `msg` ek dict hai. Model uske sirf paanch hisse dekhta hai:

- `question`, `lang`, `prompt` (hamare prompt ka version) aur `model` (kaunsa model);
- `facts`: is passenger ke bag ke baare mein jo pata hai uska dict, aam sawaalon par khaali.

`id`, `at` (time seconds mein) aur `passenger` wo kabhi nahi dekhta.

**Do messages ek jawab tabhi baantte hain jab paanchon hisse ek jaise hon, aur tab hamesha.**

- `question` mein capitals se fark nahi padta, kitni bhi white space ek saath ho to ek space ginti hai, aur siron ki white space nahi gini jaati.
- `facts` mein keys ke kram se fark nahi padta. Baaki har cheez se padta hai: number `2` text `"2"` nahi hai.

`store.get(key)` wo deta hai jo tumne is key par save kiya, ya `None`. `store.put(key, value)` save karta hai. Key text honi chahiye; value kuch bhi ho sakti hai. Jawab ki umar uske likhe jaane ke time se ginti hai.

**`{"from": ..., "text": ...}` return karo**, isi kram mein:

1. Saved jawab zyada se zyada `fresh` second purana hai: use `"from": "saved"` ke saath return karo. Model ko call mat karo.
2. Warna `ask_model(msg)` ek baar call karo. Wo text deta hai, ya `None` jab model fail ho. Text ko time `at` ke saath purane ki jagah save karo, aur `"from": "model"` ke saath return karo.
3. Model fail hua aur saved jawab zyada se zyada `stale` second purana hai: use `"from": "old"` ke saath return karo.
4. Warna: `{"from": "nobody", "text": None}`.
