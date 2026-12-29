**`1` se `n` saare numbers wale wo binary search trees gino jinme `pd` ki search theek `p1, p2, ..., pd` ko isi order me kholti hai.** Count modulo `1000000007` print karo; koi tree fit na ho to `0`.

Tree drawers ka ek cabinet hai jisme sabse upar ek drawer hai. Har drawer me ek number hai aur uske neeche ek **left** aur ek **right** drawer ho sakta hai. Left ke neeche ke saare numbers upar wale se chhote, aur right ke neeche ke saare bade hote hain (**binary search tree**).

Search sabse upar se shuru hoti hai: chhota ho to left, bada ho to right, jab tak chahiye wala drawer khul na jaye. Do trees alag hain agar kisi number ke neeche left ya right number alag ho.

Function `countCabinets(n, path)` likho (Python aur C me: `count_cabinets`) jo yeh count lautaye.
