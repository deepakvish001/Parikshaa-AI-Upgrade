`R` rows aur `C` columns wale shelf par ek matching game simulate karo, aur game rukne par shelf lautao.

Har cell me ek mithai hai, jo capital letter se dikhti hai, ya cell khaali hai, jo `.` se dikhta hai. Game rounds me chalta hai:

1. Har wo mithai mark karo jo kisi row ya column me **teen ya zyada ek jaisi mithaiyon** ki lagataar line me hai. Ek mithai row aur column dono ki line me ho sakti hai.
2. Saari marked mithaiyan **ek saath** hata do.
3. Har column me bachi mithaiyan seedha neeche girti hain, apne kram me. Khaali cells upar reh jaate hain.

Rounds tab tak chalte hain jab tak koi round kuch mark na kare. Khaali cells kabhi line nahi banate.

**Game rukne par shelf kaisa hoga, batao.**

Function `crush(board)` likho jo rows upar se neeche leta hai aur aakhri rows lautata hai.
