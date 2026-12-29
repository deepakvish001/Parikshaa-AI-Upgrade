Health insurance company ki chat reply tabhi se dikhati hai jab model use likh hi raha hota hai, tukda tukda. Kuch phrases member tak kabhi nahi pahunchne chahiye, jaise "will be paid", kyunki ye sirf claims desk tay karti hai. Pehla check har tukde ko akele dekhta tha. Tukde aaye `wi`, `ll be pa`, `id`, aur waada screen par khada tha. Doosre check ne poore reply ka intezaar kiya, aur members 20 second tak khaali bubble dekhte rahe.

**Class `Guard` likho.** `Guard(phrases)` ko mana kiye hue phrases milte hain: chhote letters aur digits, words ke beech ek space. Reply mein bade aur chhote letters ek hi maane jaate hain.

- `feed(piece)` agla tukda leta hai aur wo text lautata hai jo **abhi** dikhaya ja sakta hai (shaayad `""`).
- `end()` aakhri tukde ke baad ek baar call hota hai aur bacha hua dikhane layak text lautata hai.
- `stopped` phrase milte hi `True` hai, usse pehle `False`.

**Phrase kab milta hai?** Jab uske letters reply mein hon aur poore words hon: theek pehle aur theek baad koi letter ya digit nahi (`str.isalnum`), ya reply wahin shuru ya khatam hota hai. `unapproved` ke andar `approved` nahi milta. Isliye ab tak aaye text ke bilkul ant wala phrase tabhi milta hai jab agla character aaye, ya `end()` par.

**Pehla phrase milne ke baad** uske pehle letter se pehle ka sab dikhaya jaata hai, aur phir kuch nahi: `feed` aur `end` `""` lautate hain. Pehla phrase wo hai jiska aakhri letter pehle aaye; do ek hi letter par khatam hon to lamba wala.

**Abhi kya dikhaya ja sakta hai?** Jitna zyada ho sake. Sirf us sabse pehli jagah se roko jahan mana kiya hua phrase abhi bhi ban raha ho sakta hai: word ke shuru ki wo jagah jahan se ab tak ka **saara** text kisi phrase ki shuruaat hai, ya poora phrase hai jo agle character ka intezaar kar raha hai. Us jagah se pehle ka sab turant lautana hai.

Tumhare functions jo lautate hain, wo jod kar hamesha wahi hota hai, chahe reply kaise bhi tukdon mein kata ho.
