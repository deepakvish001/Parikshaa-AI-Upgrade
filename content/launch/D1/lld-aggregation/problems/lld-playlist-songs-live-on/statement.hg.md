**`Song` aur `Playlist` classes likho**, taaki ek song kai playlists par ho sake aur playlist delete hone ke baad bhi zinda rahe.

`Song(title, seconds)` ke chaar methods hain:

- `title()` aur `seconds()` wahi dete hain jo constructor ko mila.
- `play()` song ko ek baar bajata hai.
- `plays()` batata hai song kitni baar baja, shuru mein `0`.

`Playlist()` khaali shuru hoti hai aur uske teen methods hain:

- `add(song)` song ko aakhir mein rakhta hai. Wahi song dobara bhi add ho sakta hai; tab wo playlist par do baar hai.
- `length()` saare songs ke seconds ka jod deta hai. Jo song do baar hai wo do baar ginta hai.
- `playAll()` playlist ka har song bajata hai, pehle se aakhri tak. Jo song do baar hai wo do baar bajta hai.

Tumhari classes ke aas paas ka program saare songs apni library mein rakhta hai. Wo **wahi** `Song` object kai playlists ko deta hai aur use seedha bhi bajata hai. **Ye saare plays usi ek song par gine jaate hain.** Playlist delete hone par program sirf `Playlist` object ko phenkta hai. Uske songs ke plays bane rehte hain aur wo baaki playlists par rehte hain.

Python mein aakhri method ka naam `play_all` hai.
