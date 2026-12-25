Ek post office cabinet me parcel numbers `1` se `n` drawers ke ek tree me rakhe hain. Sabse upar ek drawer hai. Har drawer me ek number hai aur uske neeche ek **left** drawer aur ek **right** drawer ho sakta hai. Left drawer ke neeche ke saare numbers upar wale number se chhote hote hain, aur right drawer ke neeche ke saare numbers bade. Aise tree ko **binary search tree** kehte hain.

Parcel dhoondhne ke liye clerk sabse upar wale drawer se shuru karta hai. Chahiye number chhota ho to left, bada ho to right jaata hai, jab tak wo mil na jaye. Kal usne `p1, p2, ..., pd` numbers wale drawers isi order me khole, aur `pd` wahi parcel tha jo chahiye tha.

**Gino ki kitne cabinets (jinme `1` se `n` saare numbers hon) me `pd` ki search theek yahi drawers isi order me kholti hai.** Do cabinets alag hain agar kisi number ke neeche left ya right number alag ho. Count modulo `1000000007` print karo; koi cabinet fit na ho to `0`.

Function `countCabinets(n, path)` likho (Python aur C me: `count_cabinets`) jo yeh count lautaye.
