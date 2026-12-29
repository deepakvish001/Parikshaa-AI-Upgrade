**`Timetable` class likho**, din ka plan jo bante waqt ek baar jaancha jaata hai aur uske baad kabhi nahi badalta, jabki jis list se wo bana wo badalti rehti hai.

`Period` class di hui hai: khule fields `subject`, `start` aur `end`, samay minutes mein. Period `start` se `end` tak ke minutes gherta hai, par `end` shaamil nahi. Is class ko badalna nahi hai.

`Timetable(periods)` kisi bhi kram mein `Period` objects ki list leta hai. Wo error throw karta hai jab

- kisi period ka `start` uske `end` ke barabar ya upar ho, ya
- do periods ka koi minute saajha ho. Jis minute par ek period khatam hota hai, usi par doosra shuru ho sakta hai.

Error Python mein `ValueError`, Java mein `IllegalArgumentException`, C++ mein `invalid_argument` aur JavaScript mein `Error` hai. Khaali list theek hai. Ek subject kai baar aa sakta hai. C++ mein in sab lists mein `shared_ptr<Period>` hote hain.

- `at(minute)` us period ka subject deta hai jo is minute ko gherta hai, ya `free`.
- `busy()` batata hai ki periods kul kitne minutes gherte hain.
- `periods()` `Period` objects ki list deta hai, sabse pehle shuru hone wala pehle.

**Caller ki list caller ki hi rehti hai.** Constructor use na badle, uska kram bhi nahi. Banne ke baad program apni list mein periods jodta, hataata aur edit karta rehta hai, aur un `Period` objects ko bhi edit karta hai jo `periods()` ne diye. Isme se kisi se bhi timetable na badle.
