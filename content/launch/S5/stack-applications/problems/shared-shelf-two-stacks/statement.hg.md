Aman aur Bilal ek hostel room aur ek lamba book shelf share karte hain jisme ek line me `cap` slots hain. Baat barabar rakhne ke liye Aman apni books **baayen** end se rakhna shuru karta hai, aur Bilal **daayen** end se. Har ek apni books ko stack ki tarah rakhta hai: nayi book uski aakhri book ke bagal me, beech ki taraf, jaati hai, aur wo sirf wahi book wapas le sakta hai jo usne sabse baad me rakhi. Khaali slots hamesha beech me hote hain, dono dheron ke beech.

`q` commands hain, har line par ek:

- `put A x` ya `put B x`: Aman (ya Bilal) book `x` apne dher par rakhta hai. Agar shelf par kahin bhi koi slot khaali nahi, to kuch nahi badalta aur jawab `FULL` hai. Warna jawab `OK` hai.
- `take A` ya `take B`: Aman (ya Bilal) apni sabse nayi book wapas leta hai. Jawab uska number hai, ya `EMPTY` agar uski koi book shelf par nahi.

Dhyan do ki ek insaan shelf ka aadhe se bahut zyada hissa use kar sakta hai: shelf tabhi full hai jab **saare** `cap` slots me books hon.

**Commands ko order me chalao aur har ek ka jawab apni alag line par print karo.**

Shelf ko size `cap` ke **ek** array `a` ki tarah banao jo dono stacks rakhe, counts `sa` aur `sb` ke saath. `putBook(side, x)` aur `takeBook(side)` likho (Python aur C me: `put_book`, `take_book`), jahan Aman ke liye `side` `0` aur Bilal ke liye `1` hai. Shelf full ho to `putBook` `false` lautata hai; us side ki koi book na ho to `takeBook` `-1` lautata hai. Dono O(1) hone chahiye.
