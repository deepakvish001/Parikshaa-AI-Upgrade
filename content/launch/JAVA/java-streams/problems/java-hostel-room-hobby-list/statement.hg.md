Ek hostel floor par `r` rooms hain. Har room ne warden ko apne students ki likhi hobbies ki list di hai. List khali ho sakti hai, aur ek hi hobby kai baar likhi ho sakti hai, ek room mein ya kai rooms mein.

**`static List<String> floorHobbies(List<List<String>> rooms)` likho.** Floor ki har **alag** hobby return karo, us order mein jismein wo **pehli baar aati hai** jab tum room by room, left se right padho. Koi hobby hi na ho to empty list return karo; program tab `NONE` print karta hai.

Program pehle alag hobbies ki ginti print karta hai, phir tumhari list. Ise ek stream se karne ki koshish karo jo andar ki lists kholti hai.
