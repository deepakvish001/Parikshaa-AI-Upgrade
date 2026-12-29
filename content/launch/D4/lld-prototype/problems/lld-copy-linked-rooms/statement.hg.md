**`Room` aur `Copier` classes likho**, taaki building ke plan ki copy un sab cheezon ke saath bane jahan tak wo le jaata hai.

Plan parts se banta hai jo doosre parts par ishaara karte hain. `Part` interface diya hua hai:

- `label()` plan par likha word return karta hai; `rename(name)` naam badalta hai.
- `links()` un parts ki nayi list return karta hai jin par ye ishaara karta hai, kram mein.
- `link(part)` doosre part par, ya khud par, ek pointer jodta hai.
- `blank()` usi class ka naya part return karta hai, usi naam aur settings ke saath, par bina links ke.

`Room(name)`: uska label uska naam hai. Uske kitne bhi links ho sakte hain, ek hi part par do bhi; `link` ant mein jodta hai. Program ke paas ek aur part hai, `Lift`, jo sirf ek link rakhta hai aur jiski apni ek setting hai. `Copier` ko uske saath bhi chalna hai.

`Copier()` ka ek method hai, `copy(part)`. Wo is part ki **aur links se jahan tak pahunch sakte hain us sab ki** copy return karta hai:

- Copy ka aakaar wahi hai: wahi labels, wahi links usi kram mein. Jahan do purane parts ek part par ishaara karte hain, wahan unki copies ek hi copy par ishaara karti hain. Circle circle hi rehta hai.
- Koi copy kiya hua part purana part nahi hota, na us par ishaara karta hai. Purane parts nahi badalte.
- Alag parts ka label ek jaisa ho sakta hai.
- Copier yaad rakhta hai: jis part ko wo copy kar chuka hai, is call mein ya pehle, uski wahi ek copy rehti hai. Uske baad ke badlaav dobara copy nahi hote. Doosra `Copier` apni copies banata hai.

Chain 1400 parts lambi ho sakti hai, isliye tumhari calls ki gehraai uske saath nahi badhni chahiye.
