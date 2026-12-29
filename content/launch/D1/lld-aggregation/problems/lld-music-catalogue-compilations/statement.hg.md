**`Catalogue` class likho** artists, albums aur tracks ke liye, taaki delete karne par wahi jaaye jise jaana hai, aur kuch nahi.

Artist ke **apne albums** hote hain. **Compilation** kisi artist ka nahi hota aur pehle se bane tracks jama karta hai. Apne albums aur compilations ke titles ek hi set mein hain. Track apne album par banta hai; wo us album ke artist ka hota hai aur uske guests ho sakte hain.

Ye methods true dete hain. Jab koi zaroori naam na ho ya nayi cheez ka naam pehle se liya ho, tab wo false dete hain aur kuch nahi badalte, aur neeche ke cases mein bhi:

- `addArtist(name)`, `addCompilation(title)`
- `addAlbum(title, artist)` artist ka apna album jodta hai.
- `addTrack(track, album)` apne album ke aakhir mein track banata hai; compilation ho to false.
- `addGuest(track, artist)`; artist pehle se track par ho to false.
- `include(track, compilation)` track ko aakhir mein rakhta hai; kisi ka apna album ho, ya track pehle se usme ho to false.
- `deleteAlbum(title)` apna album ya compilation delete karta hai.
- `deleteArtist(name)` artist ke saare apne albums delete karta hai aur artist ko har track se hata deta hai.

**Har delete ke baad:**

1. Track tab jaata hai jab uska **koi artist na bache**, ya wo ab **na** kisi apne album par ho, **na** kisi compilation par. Tab wo har compilation se bhi nikal jaata hai.
2. Jis compilation ka aakhri track rule 1 se jaaye wo bhi jaata hai. Jo pehle se khaali tha wo rehta hai.
3. Baaki sab rehta hai, apne kram mein. Jo naam chala gaya wo kisi nayi cheez ko mil sakta hai.

Sawaal lists dete hain, jo naam na ho uske liye khaali:

- `tracks(title)`: apne album ya compilation ke tracks, kram mein.
- `artists(track)`: pehle album ka artist, phir guests jodne ke kram mein, delete hue logon ke bina.
- `albums(artist)`: artist ke apne albums aur baaki sab jinme artist ka koi track hai, us kram mein jisme wo catalogue mein jode gaye.
- `allTracks()`: saare tracks, banne ke kram mein.
- `hasAlbum(title)` true ya false deta hai, compilations ke liye bhi.

Program ek saath do catalogues ke saath kaam karta hai.

Python mein methods ke naam `add_artist`, `add_album`, `add_compilation`, `add_track`, `add_guest`, `delete_album`, `delete_artist`, `all_tracks` aur `has_album` hain.
