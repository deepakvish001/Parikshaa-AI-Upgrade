**`FileSaver` class ko chhota banao**: defaults wale do options, aur khaali naam jab purani file rehni chahiye.

Starter ke saver mein das options hain. Callers ne aaj tak sirf do istemal kiye hain, folder aur ye ki purani file replace ho sakti hai ya nahi. Baaki aath ki value hamesha wahi rehti hai aur wo kuch nahi badalte. Aaj jo saver replace nahi kar sakta, wo save karne se mana kar deta hai. Ab se use khaali naam dhoondhna hai.

`Drive` interface diya hua hai: `has(path)` batata hai ki `path` par file hai ya nahi, aur `write(path, text)` file likhta hai, purani ho to uske upar.

Saver teen tarah se banta hai:

- `FileSaver(drive)`: folder `docs`, purani files replace hoti hain
- `FileSaver(drive, folder)`: purani files replace hoti hain
- `FileSaver(drive, folder, replace)`: `replace` true ya false hai

Uska ek method hai, `save(name, text)`. Wo `text` ko theek ek `write` se likhta hai aur jo path istemal kiya wo return karta hai:

- Path `folder/name` hai.
- Jab `replace` false ho aur drive par wahan file ho, to saver `folder/name-2` dekhta hai, phir `folder/name-3` aur aage, aur jo pehla path khaali mile use leta hai.

Kai savers ek hi drive istemal karte hain, aur program khud bhi files rakhta aur delete karta hai. Isliye is waqt kaun sa path khaali hai ye sirf drive jaanti hai. Ek saver ke options doosre saver ko kabhi nahi badalte.
