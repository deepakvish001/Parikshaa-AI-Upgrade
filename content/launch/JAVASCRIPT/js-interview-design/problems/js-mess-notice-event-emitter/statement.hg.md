Mess ke students khaane ke notices sunte hain. Notice padhte waqt hi koi student list mein jud sakta hai ya hat sakta hai.

**Class `NoticeBoard` likho.** Event ek number hai, listener ek function hai jo ek argument `word` leta hai.

- `on(event, fn)` `fn` ko event ki list ke ant mein jodta hai. `true` return karo, ya `false` (aur kuch mat badlo) agar `fn` pehle se us list mein hai.
- `once(event, fn)` `on` jaisa hai, par listener apni pehli call se **theek pehle** hata diya jaata hai.
- `off(event, fn)` `fn` ko us list se hatata hai, `once` se juda hua bhi. Agar wo tha to `true`, warna `false`.
- `emit(event, word)` event ke listeners ko list order mein `word` ke saath call karta hai, aur return karta hai ki is emit ne khud kitne call kiye.

`emit` chalte waqt ke rules: jo listener apni baari se pehle hat gaya wo call **nahi** hota; jo naya juda, ya hat kar dobara juda, wo agle `emit` ka intezaar karta hai. Listener board ka koi bhi method call kar sakta hai, `emit` bhi.

Class ke aas paas ka program do boards banata hai. Har student ek function hai jo apni call likhta hai aur phir usi board par student ke actions karta hai. Student ka `emit` action har board par sirf pehli baar kaam karta hai.
