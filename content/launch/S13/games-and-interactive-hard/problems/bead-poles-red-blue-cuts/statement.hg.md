Ek khilone banane wala khadi chhadiyon par laal aur neele moti lagata hai. Design `0` khaali chhadi hai, bina moti ke. `1` se `n` tak har design `i` ek pehle wale design `p_i` se banta hai: neeche se upar wahi moti, aur **sabse upar ek aur moti**, rang `c_i` ka.

Game ke liye do **alag design numbers** `i < j` chune jaate hain, aur dono designs ki ek ek nayi chhadi table par rakhi jaati hai. Rani aur Bittu baari baari khelte hain. Apni baari me Rani kisi bhi chhadi ka ek **laal** moti chunti hai aur use us chhadi par uske upar ke saare motiyon ke saath hata deti hai. Apni baari me Bittu yahi kaam ek **neele** moti ke saath karta hai. Jis khiladi ke paas apne rang ka koi moti chunne ko nahi, wo haar jaata hai.

Dono sabse achha khelte hain. `n(n-1)/2` pairs me se har ek ke liye inme se ek baat sach hoti hai:

- Rani jeetti hai, chahe koi bhi shuru kare.
- Jo shuru karta hai wo haarta hai.
- Bittu jeetta hai, chahe koi bhi shuru kare.

(Aisa kabhi nahi hota ki dono cases me shuru karne wala jeete.) **Har kism ke pairs gino.**

Function `polePairs(n, parent, colour)` likho (Python aur C me: `pole_pairs`) jo teeno ginti lautaye.
