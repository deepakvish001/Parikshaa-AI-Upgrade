**`PriceBook` class ko chhota karo**, taaki disk par har asli badlaav ki ek line jaaye aur koi doosri line nahi.

Starter ki class chalti hai. Wo lines import bhi kar sakti hai, doosri book se sync bhi, aur plug-in hooks bhi call karti hai. In teeno ko kabhi kisi ne call nahi kiya. Par inki wajah se har badlaav ek doosri line `queue ...` bhi likhta hai, aur disk bharti jaati hai. Program ko sirf teen operations chahiye.

`Disk` interface diya hua hai. Usme ek method hai, `write(line)`.

- `PriceBook(disk)` khaali shuru hoti hai aur sirf apni `disk` par likhti hai. Program ke paas ek saath do books khuli hain, har ek ki apni disk.
- `set(name, price)` `name` ka price rakhta hai. Price naya ya alag ho to line `set name price` likhta hai. `name` ka price pehle se yahi ho to kuch nahi likha jaata.
- `get(name)` price return karta hai, ya `-1` jab `name` book mein nahi hai. Ye kuch nahi likhta.
- `remove(name)` `name` ko hataata hai, line `remove name` likhta hai aur true return karta hai. `name` book mein na ho to kuch nahi likhta aur false return karta hai.

Hataaya hua naam phir se set ho sakta hai, naye ki tarah.

Jo cheez in niyamon ko nahi chahiye, use tum delete kar sakte ho.
