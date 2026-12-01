Jodhpur me Rathore parivaar ki purani haveli ki chhat sapaat patthar ki hai. Ye `r` rows aur `c` columns ke square tiles ka grid hai, aur tiles barabar nahi hain: tile `(i, j)` `h[i][j]` units ooncha hai. Saalon ki marammat ke baad kuch tiles neeche hain, kuch oonche, aur jab monsoon aata hai, to poori chhat par paani ke gaddhe ban jaate hain.

Dadaji jaanna chahte hain ki chhat kitna paani rakh sakti hai, taaki naye drains plan kar sakein. Socho ki bahut der tak baarish hoti hai, jab tak aur paani ruk na sake. Paani in niyamon se chalta hai:

- Tile ka paani us tile par beh sakta hai jo uske saath ek **side** share karta hai (upar, neeche, baayein ya daayein). Jo tiles sirf kone par milte hain, wo **jude nahi** hain.
- Paani chhat se sirf **bahari kinare** se beh sakta hai: pehli ya aakhri row, ya pehle ya aakhri column ke tile se.
- To tile par paani kisi level tak khada rehta hai, aur wo level wo sabse neechi oonchai hai jis par paani ko chhat se nikalne ka raasta phir bhi mil jaata. Kinare ka tile kabhi paani nahi rakhta.

**Har chhat ke liye print karo ki kul kitna paani us par rukta hai, aur kitne tiles kuch paani rakhte hain.** Level `L` aur oonchai `h` wala tile `L − h` units paani rakhta hai jab `L > h`.

Kul `t` chhatein (test cases) hain. Function `trappedWater(h)` likho (Python aur C me: `trapped_water`) jo ek chhat ke do numbers lautaye. Ek chhat me `10^5` tiles ho sakte hain, isliye chhat ko baar-baar tab tak bharna jab tak kuch na badle, bahut dheema hai. Kul paani `2147483647` paar kar sakta hai: 64-bit integers lo.
