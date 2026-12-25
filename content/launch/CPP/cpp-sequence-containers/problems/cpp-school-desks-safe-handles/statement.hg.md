Students ek lambi row mein baithte hain. Naya student aage ya peeche judta hai, aur sirf sabse aage ya sabse peeche wala student hi jaata hai. Har student ke marks hain.

Student ke judte hi teacher ek **slip** leta hai: ek `int*` jo us student ke marks par point karta hai. Teacher bahut baad mein slip se marks badal ya padh sakta hai. Jab tak wo student row mein hai, slip **usi student ke asli marks** par point karti rehni chahiye, chahe kitne bhi aur log jude ya jaayein.

**Class `Row` likho** jismein ye functions hon.
- `int* joinFront(int m)` aur `int* joinBack(int m)` marks `m` wale naye student ko baithate hain aur slip return karte hain.
- `void leaveFront()` aur `void leaveBack()` ek student hataate hain; ye tabhi call hote hain jab row khaali na ho.
- `int& seat(int i)` position `i` (0 sabse aage) wale student ke marks deta hai, aur `int size() const` students ki ginti.

Class ke aas paas ka program likha hua hai. Wo jaa chuke student ki slip kabhi use nahi karta.
