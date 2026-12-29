Har train ke liye ek announcement function banao. Wo train ka timetable wala minute plus **call karte waqt** station board ki delay batata hai.

**`make_announcers(trains, board)` likho.** `trains` `(name, minute)` pairs ki list hai aur `board` ek dict hai jiski key `"delay"` me abhi ki delay hai. **Functions ki list return karo**, har train ke liye ek, usi order me. Har function koi argument nahi leta aur string `"<name> <minute + delay>"` return karta hai.

Dhyan do: program baad me `board["delay"]` badalta hai, aur tumhare function ke return hote hi `trains` list ki har entry ko cancelled train se overwrite kar deta hai. Button ko phir bhi wahi train announce karni hai jiske liye wo bana tha. Tumhare function ke aas paas ka program likha hua hai.
