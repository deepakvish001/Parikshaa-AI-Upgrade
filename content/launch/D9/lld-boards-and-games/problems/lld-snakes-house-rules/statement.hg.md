**`StartWith`, `Bounce`, `RollAgain` aur `Game` classes likho**, snakes and ladders ka game jisme har ghar apne house rules jod sake.

`HouseRule` interface diya hua hai, do methods ke saath:

- `move(at, roll, to)`: token `at` par khada hai, dice par `roll` aaya hai, aur ab tak wo `to` par jaata. Wo square return karta hai jahan token uski jagah jaaye, ya badlaav na ho to `to`.
- `again(roll, square)`: `roll` laakar `square` par pahuncha player kya ek baar aur roll karega?

Tumhare teen rules (jo yahan nahi likha wo kuch nahi badalta, aur `again` false hai):

- `StartWith(number)`: square `0` par khada token wahin rehta hai, jab tak `roll` barabar `number` na ho.
- `Bounce(last)`: jo token `last` ke paar jaata wo utne hi squares wapas aata hai jitne zyada the. `last` 20 ho to square 23 ban jaata hai 17.
- `RollAgain(number)`: `again` true hota hai jab `roll` barabar `number` ho.

`Game(last, names)`: saare tokens `0` par shuru hote hain, aur baari `names` ke kram mein aati hai.

- `addJump(start, end)` ek snake ya ladder lagata hai aur true return karta hai. Wo sirf false return karta hai agar `start` `1..last-1` mein nahi, `end` `1..last` mein nahi, dono barabar hain, ya `start` par pehle se jump hai. Jo tokens `start` par khade hain wo wahin rehte hain.
- `addRule(rule)` aage ke rolls ke liye ek rule jodta hai.
- `roll(number)` baari wale player ko chalata hai aur token ka aakhri square return karta hai:
  1. `to` hai `at + number`. Har rule use badalta hai, **usi kram mein jisme rules jode gaye**.
  2. Agar `to` ab `last` se bada hai, to token `at` par hi rehta hai.
  3. Agar token `at` se hata hai aur naye square par jump shuru hota hai, to wo ye ek jump leta hai, doosra nahi.
  4. `last` par pahuncha token jeet jaata hai aur game khatam. Warna baari aage jaati hai, jab tak kisi rule ka `again` is aakhri square ke liye true na ho.
  
  Game khatam hone ke baad `roll` sirf `-1` return karta hai.
- `where(name)` player ka square deta hai. `turn()` baari wale player ka naam deta hai, game ke baad `-`. `winner()` naam deta hai, ya `-`.

Program ke paas apne house rules bhi hain. Kai games ek saath chal sakte hain. Python mein: `add_jump`, `add_rule`.
