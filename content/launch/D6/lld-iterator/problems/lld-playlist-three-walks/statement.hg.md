**`Playlist` class aur uske walks likho**, taaki program gaanon ko aage se, peeche se, ya sirf un gaanon par chal sake jo filter ko pasand hain, aur andar ki list kabhi na dekhe.

Teen cheezein di hui hain. `Song` ke paas `name` aur `minutes` hain. `SongFilter` ka ek method hai, `accepts(song)`, jo true ya false deta hai. `SongWalk` batata hai ki walk kya kar sakta hai:

- `hasNext()`: true jab is walk ke paas dene ko gaana baaki hai. Ise kitni bhi baar call karo, agla gaana kabhi nahi badalta.
- `next()`: agle gaane ka naam deta hai aur aage badhta hai. Kuch na bacha ho to `none` deta hai, chahe kitni baar call karo. Ye tab bhi chale jab pehle kisi ne `hasNext()` call na kiya ho.

`Playlist()` khaali shuru hoti hai aur uske chaar methods hain:

- `add(song)`: gaana ant mein jodta hai. Wahi naam phir aa sakta hai; wo ek aur gaana hai.
- `forward()`: pehle gaane se aakhri tak ka naya walk.
- `backward()`: aakhri gaane se pehle tak ka naya walk.
- `matching(filter)`: pehle se aakhri tak, sirf un gaanon ka naya walk jinhe `filter` accept karta hai.

Har call **apni shuruaat par khada naya walk** deta hai, aur walk playlist ko kabhi nahi badalta. Jab koi walk chal raha ho tab gaana nahi judta.

Filters tumhari classes ke aas paas ke program ke hain. Starter mein walks ke liye ek class hai, `PlaylistWalk`; use badal sakte ho ya aur classes likh sakte ho.

Python mein methods ke naam `has_next` aur `next` hain.
