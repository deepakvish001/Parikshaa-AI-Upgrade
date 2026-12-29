**`PlateStack` class likho**: plates ka dher jiski ek limit hai, aur plate sirf upar rakhi ya upar se li ja sakti hai.

`Shelf` class di hui hai: plates ki ek line jisme `add(plate)`, `insertAt(index, plate)`, `removeAt(index)`, `get(index)` aur `size()` hain. Use apni class ke andar istemal karo. Par **`PlateStack` khud `Shelf` nahi hona chahiye**: jiske haath mein stack hai, uske paas doosri plates ke neeche plate ghusane ka koi raasta na ho.

`PlateStack(limit)` khaali shuru hota hai aur uske ye methods hain. Plate `1` se shuru hone wala poora number hai.

- `push(plate)` ek plate upar rakhkar `true` deta hai. `limit` plates pehle se hon to `false` deta hai aur kuch nahi badalta.
- `pushAll(plates)` list ki plates rakhta hai, pehli wali pehle, aur `true` deta hai. Agar wo **saari** na aa payein, to ek bhi nahi rakhta aur `false` deta hai.
- `pop()` upar wali plate hatakar deta hai; `top()` sirf batata hai. Khaali stack par dono `0` dete hain.
- `size()` batata hai kitni plates hain, `room()` kitni aur aa sakti hain.
- `pushed()` batata hai ki is stack par ab tak kitni plates rakhi gayin, kisi bhi tareeke se. Baad mein hatayi gayi plates bhi ginti mein rehti hain.
- `fromTop()` plates ki nayi list deta hai, sabse upar wali pehle.
- `moveTo(other, count)` upar se ek ek karke `count` plates doosre `PlateStack` par le jaata hai, isliye wahan unka kram ulta hota hai. Wo `true` deta hai. Yahan `count` se kam hon ya wahan saari na aa payein, to ek bhi nahi le jaata aur `false` deta hai. `other` kabhi khud wahi stack nahi hota.

Python mein naam `insert_at`, `remove_at`, `push_all`, `from_top` aur `move_to` hain.
