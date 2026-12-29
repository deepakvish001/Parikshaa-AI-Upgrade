**`fetch_all(board, first, last, cap)` likho**: din `first` se din `last` tak ki saari readings ek aise server se laao jo lambe jawab chupchaap kaat deta hai.

Ek officer kheton ke pumps ki purani readings mein bijli ki chori dhoondh rahi hain. Hamari copy mein buwaai ke busy hafton ki rows bahut kam hain.

`board.fetch(a, b)` din `a` se din `b` tak ki readings lautata hai, dono shaamil, dinon ke kram mein, par **`cap` se zyada rows kabhi nahi**. Baaki wo chhod deta hai aur kuch nahi kehta. Isliye `cap` se kam rows wala jawab poora hai, aur theek `cap` rows wala kata hua ho sakta hai: tum bata nahi sakte.

Din poore numbers hain; din 1 archive ka pehla din hai.

- Pehle poora period maango.
- Jawab kata hua ho sakta hai to use phenk do aur period ke do aadhe hisse maango, pehle wala hissa pehle, dono par yahi niyam. `n` din mein pehle hisse ke `n // 2` din hote hain.
- Ek akele din ka jawab kata hua ho sakta hai to uski rows rakho aur din note karo.

**Ek pair return karo**: saari rows ki list, dinon ke kram mein, aur note kiye hue dinon ki list, kram mein.
