Tukda tukda aane wale chat reply mein mana kiye hue phrases roko, aur baaki sab jitni jaldi ho sake dikhao.

Health insurance company ki chat "will be paid" nahi keh sakti; ye sirf claims desk tay karti hai. Har tukde ko akele dekhne wale check se `wi`, `ll be pa`, `id` nikal gaya. Poore reply ko dekhne wale check ne members se intezaar karwaya.

**Class `Guard` likho.** `Guard(phrases)` ko mana kiye hue phrases milte hain: chhote letters aur digits, words ke beech ek space. Reply mein bade aur chhote letters ek hi maane jaate hain.

- `feed(piece)` agla tukda leta hai aur wo text lautata hai jo **abhi** dikhaya ja sakta hai (shaayad `""`).
- `end()` aakhri tukde ke baad ek baar call hota hai aur bacha hua dikhane layak text lautata hai.
- `stopped` phrase milte hi `True` hai, usse pehle `False`.

**Phrase kab milta hai?** Jab wo reply mein poore words ki tarah ho: theek pehle aur baad koi letter ya digit nahi (`str.isalnum`), ya reply wahin shuru ya khatam hota hai. `unapproved` ke andar `approved` nahi milta. Isliye ab tak aaye text ke ant wala phrase tabhi milta hai jab agla character aaye, ya `end()` par.

**Pehla phrase milne ke baad** uske pehle letter se pehle ka sab dikhaya jaata hai, aur phir kuch nahi: `feed` aur `end` `""` lautate hain. Pehla phrase wo hai jiska aakhri letter pehle aaye; do ek hi letter par khatam hon to lamba wala.

**Abhi kya dikhaya ja sakta hai?** Jitna zyada ho sake. Sirf us sabse pehli jagah se roko jahan phrase abhi bhi ban raha ho sakta hai. Yaani word ka wo shuru jahan se ab tak ka **saara** text kisi phrase ki shuruaat hai, ya poora phrase jo agle character ka intezaar kar raha hai. Us jagah se pehle ka sab turant lautao.

Tumhare functions jo lautate hain, wo jod kar hamesha wahi hota hai, chahe reply kaise bhi tukdon mein kata ho.
