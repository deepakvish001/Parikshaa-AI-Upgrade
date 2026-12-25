Film set par har camera unit apne shot ka result bhejti hai. Kuch units purane radio use karti hain jo ek message dohrate hain ya do alag message bhej dete hain.

**Function `reportAll(items)` likho.** `items` ki har entry number, promise, ya **thenable** hai: yaani aisa object jisme `then(onOk, onFail)` method ho. Ek promise return karo jo **har** entry ke settle hone ke baad `items` ke order mein strings ke array ke saath fulfil ho:

- `"ok:x"` agar entry `x` ke saath fulfil hui (number khud ki value ke saath fulfilled gina jaata hai),
- `"no:x"` agar wo `x` ke saath reject hui.

Entry **ek hi baar** settle hoti hai: sirf uski pehli baat gini jaati hai. Thenable `onOk` ya `onFail` kai baar call kar sakta hai, dono call kar sakta hai, `then` se throw kar sakta hai (ye rejection hai, agar usne pehle koi callback call nahi kiya). Tumhara promise kabhi reject nahi hota. Khali `items` par `[]` se fulfil ho.

`Promise.all`, `allSettled`, `race` ya `any` use mat karo: program unhe hata deta hai.
