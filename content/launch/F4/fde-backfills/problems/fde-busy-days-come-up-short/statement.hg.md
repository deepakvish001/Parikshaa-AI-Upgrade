Ek vigilance officer kheton ke pumps ki paanch saal ki readings mein bijli ki chori dhoondh rahi hain. Copy ke baad wo kehti hain: "Buwaai ke hafton mein usse bahut kam readings hain jitni mere logon ne likhi thin. Shaant hafte poore hain."

Board ka purana server ek hi tarah ki request ka jawab deta hai: `board.fetch(a, b)` din `a` se din `b` tak ki readings lautata hai, dono shaamil, dinon ke kram mein. Par wo **`cap` se zyada rows kabhi nahi lautata**. Zyada hon to baaki chhod deta hai aur kuch nahi kehta. Isliye `cap` se kam rows wala jawab poora hai, aur theek `cap` rows wala poora ho bhi sakta hai aur nahi bhi: tum bata nahi sakte.

**`fetch_all(board, first, last, cap)` likho.** Yahan din poore numbers hain: din 1 archive ka pehla din hai.

- Pehle poora period maango.
- Agar jawab kata hua ho sakta hai, to use phenk do aur uski jagah period ke do aadhe hisse maango, pehle wala hissa pehle, dono par yahi niyam. `n` din ke period ke pehle hisse mein `n // 2` din hote hain.
- Ek akele din ke do hisse nahi ho sakte. Agar uska jawab kata hua ho sakta hai, to jo rows mili hain unhe rakho aur din note karo: kisi ko board se uske baare mein poochhna hoga.

Ek pair return karo: saari rows ki list, dinon ke kram mein, aur note kiye hue dinon ki list, kram mein.
