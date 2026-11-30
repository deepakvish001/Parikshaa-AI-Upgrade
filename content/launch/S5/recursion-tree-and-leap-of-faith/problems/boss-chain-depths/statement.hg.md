Ek catering company Pune ke 40 hostels me mess chalati hai. Isme `n` employees hain, ids `1` se `n` tak. Har employee ka ek boss hai, sivaay **top bosses** ke, jinka koi boss nahi. `boss[i]` employee `i` ke boss ki id hai, ya `0` agar employee `i` top boss hai. Kai top boss ho sakte hain, aur boss ki id employee se badi bhi ho sakti hai.

Koi apne hi upar nahi hai: kisi se bhi boss-dar-boss chalo, tum hamesha ek top boss tak pahunchte ho.

Ek employee ka **level** ye hai:

- top boss ke liye `1`;
- baaki sab ke liye `1` + unke boss ka level.

To ek cook jo mess manager ke neeche hai, jo top boss ke neeche hai, level 3 par hai.

**Har employee ka level print karo, aur doosri line me sabse bada level.**

Ek function `levelOf(i)` likho (Python aur C me: `level_of`) jo employee `i` ka level lautaye. Seedha idea recursive hai: `i` ka level `boss[i]` ka level plus 1 hai. Do baaton ka dhyaan rakho:

- Ek hi chain me saare `100000` employees ho sakte hain. Agar har employee poori chain phir se chadhe, to lagbhag `5 · 10^9` steps hote hain. `level[i]` pehli baar milte hi store karo, aur agli baar stored value do.
- Wahi chain recursion ko `100000` calls gehra banati hai. C++ me 8 MB stack ke saath ye aa jaata hai. Java me kaam ko bade stack wale thread me chalao. Python, C aur JavaScript me loop aur apna stack lo.
