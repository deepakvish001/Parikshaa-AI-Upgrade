Ek railway station har train ke liye ek button chahta hai. Button dabane par us train ka expected time announce hota hai: timetable wala minute plus **dabate waqt** station board par dikh rahi delay.

**`make_announcers(trains, board)` likho.** `trains` `(name, minute)` pairs ki list hai aur `board` ek dict hai jiski key `"delay"` mein abhi ki delay hai. Har train ke liye, usi order mein, ek function ki list return karo. Har function koi argument nahi leta aur string `"<name> <minute + delay>"` return karta hai.

Dhyan do: program baad mein `board["delay"]` badalta hai, aur tumhare function ke return hote hi `trains` list ki har entry ko cancelled train se overwrite kar deta hai. Button ko phir bhi wahi train announce karni hai jiske liye wo bana tha. Tumhare function ke aas paas ka program likha hua hai.
