**`StartWith`, `Bounce`, `RollAgain` aur `Game` classes likho**, snakes and ladders ka game jisme har ghar apne house rules jod sake.

`HouseRule` interface diya hua hai, do methods ke saath:

- `move(at, roll, to)`: token `at` par khada hai, dice par `roll` aaya hai, aur isse pehle ke rules use `to` par bhejte hain. Wo square return karta hai jahan use jaana chahiye, ya badlaav na ho to `to`.
- `again(roll, square)`: `roll` laakar aur `square` par pahunchkar, kya player ek baar aur roll kar sakta hai?

Tumhare teen rules. Jo yahan nahi likha wo kuch nahi badalta, aur `again` false hota hai.

- `StartWith(number)`: square `0` par khada token wahin rehta hai, jab tak `roll` barabar `number` na ho.
- `Bounce(last)`: jo token `last` ke paar jaata wo utne hi squares wapas aata hai jitne zyada the. `last` 20 ho to square 23 ban jaata hai 17.
- `RollAgain(number)`: `again` true hota hai jab `roll` barabar `number` ho.

`Game(last, names)`: saare tokens `0` se shuru karte hain, aur players `names` ke kram mein baari lete hain.

- `addJump(start, end)` ek snake ya ladder lagata hai aur true return karta hai. Wo false return karta hai aur kuch nahi badalta agar `start` `1..last-1` mein nahi, `end` `1..last` mein nahi, dono barabar hain, ya `start` par pehle se jump hai. Jo tokens `start` par khade hain wo wahin rehte hain.
- `addRule(rule)` ek rule jodta hai, jo agle roll se ginta hai.
- `roll(number)` us player ko chalata hai jiski baari hai aur wo square return karta hai jahan token pahunchta hai:
  1. `to` hai `at + number`. Har rule use badalta hai, **usi kram mein jisme rules jode gaye**.
  2. Agar `to` ab `last` se bada hai, to token `at` par hi rehta hai.
  3. Agar token `at` se hata hai aur naye square par jump shuru hota hai, to wo ye ek jump leta hai, doosra nahi.
  4. `last` par pahuncha token jeet jaata hai aur game over hai. Warna baari aage jaati hai, jab tak kisi bhi rule ka `again` step 3 wale square ke liye true na ho.
  
  Game over hone par `roll` `-1` return karta hai aur kuch nahi badalta.
- `where(name)` player ka square deta hai. `turn()` us player ka naam deta hai jiski baari hai, game over ho to `-`. `winner()` jeetne wale ka naam deta hai, ya `-`.

Program ke paas apne house rules bhi hain. Kai games ek saath chal sakte hain. Python mein: `add_jump`, `add_rule`.
