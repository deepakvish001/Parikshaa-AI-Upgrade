**`Bookshelf` aur `BookWalk` classes likho**, taaki kai readers ek hi shelf par ek saath chal sakein, har ek apni jagah par.

`Bookshelf()` khaali shuru hoti hai:

- `add(title)`: shelf ke daaye ant mein kitaab rakhta hai. Ek title kai baar ho sakta hai; har ek apni alag kitaab hai.
- `walk()`: naya `BookWalk` deta hai jo pehli kitaab se pehle khada hai.

`BookWalk` ek reader ka shelf par raasta hai, baaye se daaye:

- `hasNext()`: true jab is reader ki jagah ke baad koi kitaab hai.
- `next()`: us kitaab ka title deta hai aur uske aage badh jaata hai. Koi na ho to `none` deta hai aur reader wahin rehta hai.
- `restart()`: is reader ko phir pehli kitaab se pehle khada karta hai.
- `fork()`: naya `BookWalk` deta hai jo abhi usi jagah khada hai. Uske baad dono apne apne hisaab se chalte hain.

**Ek reader ke chalne se doosra kabhi nahi hilta**, chahe shelf wahi ho ya alag.

Walk asli shelf ko dekhta hai, uski purani tasveer ko nahi. Reader raaste mein ho tab judi kitaabein use wahan pahunchne par milti hain. Jis reader ko `none` mil chuka hai, wo kitaab judte hi aage chal sakta hai.

Tumhari classes ke aas paas ke program ke paas kai shelves aur readers hain. `pairs` ke liye wo ek shelf par ek reader ke andar doosra reader bhi chalata hai. Shelf hamesha apne walks se zyada jeeti hai.

Python mein pehle method ka naam `has_next` hai; baaki naam wahi hain.
