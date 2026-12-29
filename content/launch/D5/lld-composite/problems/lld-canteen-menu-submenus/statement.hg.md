**`Dish` aur `Menu` classes likho**, taaki menu mein dishes, doosre menu aur aisi entries bhi aa sakein jo tumne kabhi dekhi nahi, aur menu khud ko print kar sake aur path se entry dhoondh sake.

`Entry` interface diya hua hai:

- `name()`: is entry ka naam.
- `lines(depth)`: is entry ko dikhane wali lines ki list. Har line `depth` dots se shuru hoti hai.
- `find(path)`: `path` naamon ki list hai jo **is** entry se neeche le jaati hai. Khaali path matlab yahi entry. Entry return karta hai, ya kuch nahi (`None`, `null`, `nullptr`) jab waisi koi na ho.

Tum likhoge:

- `Dish(name, price)`: ek line, naam, ek space aur price, jaise `..tea 10`. Dish ke neeche kuch nahi hota.
- `Menu(name)`: pehle apne naam ki line, phir apni entries ki lines, ek dot aur gehri, jodne ke kram mein.
  - `add(entry)` kisi bhi `Entry` ko end mein rakhta hai aur `true` deta hai. Agar khud is menu mein us naam ki entry pehle se hai, to kuch nahi badalta aur `false` deta hai. Doosre menu mein wahi naam chalega.
  - `find(path)` wahi object deta hai jo joda gaya tha, copy nahi. Path caller ka hai: use mat badlo.

Program ke paas apni ek `Entry` hai, `Combo`: wo do lines dikhata hai, aur uske neeche ek free dish milti hai. `Menu` ye na pooche ki entry kis class ki hai.
