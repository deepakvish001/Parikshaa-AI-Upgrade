**`Teacher` aur `Room` classes likho**, taaki ek teacher ke paas zyada se zyada ek room ho, ek room ka zyada se zyada ek class teacher ho, aur dono hamesha ek hi baat kahein.

- `Teacher(name)` ke ye methods hain:
  - `name()` naam return karta hai.
  - `room()` teacher ka `Room` object return karta hai, ya null jab koi room nahi.
  - `take(room)` is teacher ko `room` ka class teacher banata hai. True return karta hai, ya false jab pehle se aisa hi hai; tab kuch nahi badalta.
  - `leave()` link khatam karta hai. True return karta hai, ya false jab teacher ke paas room nahi hai.
- `Room(name)` ke paas apni taraf se wahi sab hai: `name()`, `teacher()`, `assign(teacher)` aur `clear()`.

`take` aur `assign` do taraf se ek hi kaam karte hain. Unke niyam:

- Teacher ke paas pehle jo room tha, wo **bina teacher** ke reh jaata hai.
- Jis teacher ke paas pehle ye room tha, wo **bina room** ke reh jaata hai. Dono purane partners aapas mein nahi jodte.
- Isliye ek call chaar objects tak badal sakta hai, aur unme se kisi se bhi poochho to naya jawab aana chahiye.

Objects tumhari classes ke aas paas ka program banata hai. Wo kisi teacher ya room ko der tak rakhkar baad mein pooch sakta hai, isliye object ko apna abhi ka partner hamesha pata hona chahiye.

Null Python mein `None`, C++ mein `nullptr`, aur Java aur JavaScript mein `null` hai.
