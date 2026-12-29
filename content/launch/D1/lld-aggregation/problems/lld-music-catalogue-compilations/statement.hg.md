**`Catalogue` class likho** artists, albums aur tracks ke liye, taaki delete karne par wahi jaaye jise jaana hai, aur kuch nahi.

Artist ke **apne albums** hote hain. **Compilation** kisi artist ka nahi hota aur pehle se bane tracks jama karta hai. Apne albums aur compilations ke titles ek hi set mein hain. Track apne album par banta hai; wo us album ke artist ka hota hai aur uske guests ho sakte hain.

Ye methods true dete hain, ya mana hone par false; tab kuch nahi badalta:

- `addArtist(name)`: artist pehle se ho to mana.
- `addAlbum(title, artist)`: title liya hua ho ya artist na ho to mana.
- `addCompilation(title)`: title liya hua ho to mana.
- `addTrack(track, album)` apne album ke aakhir mein track banata hai: track pehle se ho, ya `album` kisi ka apna album na ho to mana.
- `addGuest(track, artist)`: dono mein se koi na ho, ya artist pehle se track par ho to mana.
- `include(track, compilation)` track ko compilation ke aakhir mein rakhta hai: dono mein se koi na ho, `compilation` kisi ka apna album ho, ya track pehle se usme ho to mana.
- `deleteAlbum(title)` apna album ya compilation delete karta hai: wo na ho to mana.
- `deleteArtist(name)`: artist na ho to mana. Ye artist ke saare apne albums delete karta hai aur artist ko har track se hata deta hai.

**Har delete ke baad:**

1. Track tab jaata hai jab uska **koi artist na bache**, ya wo **kisi** apne album aur **kisi** compilation par na ho. Tab wo har compilation se bhi nikal jaata hai.
2. Jis compilation ka aakhri track rule 1 se jaaye wo bhi jaata hai. Jo pehle se khaali tha wo rehta hai.
3. Baaki sab rehta hai, apne kram mein. Jo naam chala gaya wo kisi nayi cheez ko mil sakta hai.

Sawaal lists dete hain, jo naam na ho uske liye khaali:

- `tracks(title)`: apne album ya compilation ke tracks, kram mein.
- `artists(track)`: pehle album ka artist, phir guests jodne ke kram mein, delete hue logon ke bina.
- `albums(artist)`: artist ke apne albums aur wo saare albums aur compilations jinme artist ka koi track hai, us kram mein jisme wo catalogue mein jode gaye.
- `allTracks()`: saare tracks, banne ke kram mein.
- `hasAlbum(title)` true ya false deta hai, compilations ke liye bhi.

Program ek saath do catalogues ke saath kaam karta hai.
