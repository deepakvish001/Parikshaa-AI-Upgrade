Ek mele ke stalls ke number `0, 1, 2, ...` hain. Har shaam committee stall `l` ko diya deti hai, phir theek `2^s` stall aage kood kar ek aur diya deti hai, aur aise hi chalti hai, **jab tak stall number `r` se upar na ho**. Yaani chune gaye stalls `l, l + 2^s, l + 2·2^s, ...` hain.

Us shaam ka **lucky code** saare chune gaye stall numbers ka bitwise XOR hai.

**Tumhe `q` shaamein di gayi hain. Har ek ka lucky code batao.**

Function `luckyCode(q, l, r, s)` likho (Python aur C me: `lucky_code`) jo shaamon ke kram me `q` codes lautaye.
