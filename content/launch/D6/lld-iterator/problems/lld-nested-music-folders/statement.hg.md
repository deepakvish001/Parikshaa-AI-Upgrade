**`Song` aur `Folder` classes likho**, taaki folder ke andar ke folders gaanon ki ek hi line ki tarah sune ja sakein, aur zaroorat se pehle kuch na khule.

Do interface diye hue hain. `Entry` wo sab kuch hai jo folder mein reh sakta hai; uska ek method `walk()` uske saare gaanon par naya `SongWalk` deta hai. `SongWalk` ke do methods hain:

- `hasNext()`: true jab koi gaana baaki hai. Dobara call karne se kuch nahi badalta.
- `next()`: agle gaane ka naam deta hai aur aage badhta hai, ya `none` jab koi na bacha ho. Ye pehle `hasNext()` call kiye bina bhi chalta hai.

Tumhari dono classes `Entry` hain:

- `Song(name)`: uska walk wahi ek naam deta hai.
- `Folder()`: `add(entry)` entry ko ant mein rakhta hai. Uska walk pehli entry ke saare gaane deta hai, phir doosri ke, aur aise hi aage. Jis entry mein koi gaana nahi, wo chupchaap chhoot jaati hai.

Program ke paas apni ek entry hai, `Remote`: doosri machine par rakha folder. Wo apne upar hua har `walk()` call aur apne walk se liya gaya har gaana likh leta hai. Isliye **folder ka walk lazy hona chahiye**:

- `Folder.walk()` entries par kuch bhi call nahi karta.
- `hasNext()` aur `next()` kisi entry par `walk()` tabhi call karte hain jab usse pehle ki saari entries khatam ho chuki hon aur abhi tak koi gaana na mila ho. Ek walk mein har entry ek baar khulti hai.
- `hasNext()` kabhi `next()` se gaana nahi leta. `next()` ka ek call ek gaana leta hai aur usse aage nahi dekhta.

Ek hi folder par kai walks khule ho sakte hain, har ek apni jagah par. Jab walk chal raha ho tab library nahi badalti. Tumhari classes ye na poochein ki entry kis class ki hai.

Python mein walk ke pehle method ka naam `has_next` hai.
