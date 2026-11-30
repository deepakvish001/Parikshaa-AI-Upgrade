Sunrise Public School me aaj Annual Day hai. Stage par `n` chairs ki ek row hai, left se number `0` se `n − 1` tak, aur `n` chief guests hain. Har guest ko theek ek chair milti hai. Principal Kulkarni faisla karne se pehle **har** mumkin seating order dekhna chahti hain.

Guests ek list me aate hain. List ki position `0` wala guest, guest `0` hai, agla guest `1`, aur aise hi aage. Kisi do guests ka naam same nahi hai.

**Kram.** Pehle chair `0` bharo, phir chair `1`, aur aise hi aage. Har chair ke liye free guests ko list ke kram me try karo: pehle guest `0` agar wo free hai, phir guest `1`, aur aise hi aage. Har baar jab saari chairs bhar jaati hain, wo ek seating order hai. To pehla order khud list hai, aur aakhri order ulti list hai.

Jaise, list anu, ravi, om lo. 6 orders ye hain:

1. anu ravi om
2. anu om ravi
3. ravi anu om
4. ravi om anu
5. om anu ravi
6. om ravi anu

Ye naamon ka alphabetical kram **nahi** hai: `om` `ravi` ke baad aata hai kyunki wo list me baad me hai.

**Har seating order isi kram me print karo, har line par ek, naam ek-ek space se alag. Phir orders ki ginti print karo.**

Ise ek recursive function `seatAll(names, used, cur, lines)` se likho (Python aur C me: `seat_all`; starter tumhari language ke exact parameters dikhata hai). `cur` me wo guests hain jo pehli chairs par baith chuke hain, aur unke liye `used[g]` true hai. Function agli chair par har free guest `g` ko list ke kram me try karta hai: `g` ko used mark karta hai, `g` ko `cur` me jodta hai, khud ko call karta hai, phir `g` ko hata kar `g` ko dobara free mark karta hai. Jab har chair bhar jaati hai, wo `cur` ko `lines` me ek line ke roop me jodta hai. Ye lautata hai ki usne kitne orders list kiye.
