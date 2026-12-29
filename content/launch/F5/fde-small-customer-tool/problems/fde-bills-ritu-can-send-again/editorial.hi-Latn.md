## Idea

Sabse achhi support call wo hai jo karni hi na pade. Uske liye page ko do kaam karne hain: har failure ke liye batana ki **padhne wala kya kar sakta hai**, aur aisa button dena jise dabana safe ho, do baar bhi. Jise kuch hota nahi dikhta wo dobara dabata hai. Ye us insaan ki galti nahi hai.

## Ek-ek kadam

**1. Salah, code nahi.** `NO_GST` se Ritu ko kuch samajh nahi aata. "Add it to the customer" se aata hai. Jis code ki salah abhi nahi hai uska naam phir bhi likha hai, taaki support turant pehchaan le.

**2. POST wala form, link kabhi nahi.** Link ko previews kholte hain, Back button kholta hai, aage dekhne wale programs kholte hain. Jo cheez bill banati hai wo is par nahi tik sakti.

**3. Jawab 303.** Browser phir GET se list kholta hai. Reload par list hi dikhti hai, koi card nahi jaata.

**4. Message card se aata hai.** Address me sirf card ki id hai, aur page dekhta hai ki wo kis haal me hai. Isliye reload ke baad bhi sach rehta hai, aur koi link me apne words nahi likh sakta.

**5. Ek card, ek baar bhejna.** Billing ka jawab 60 ms baad aata hai, aur tab tak status `failed` hi rehta hai, to doosra click bhi use `failed` paata hai. Ek `Map` yaad rakhta hai ki kaun se cards raaste me hain, aur doosra click usi promise ka intezaar karta hai:

```js
if (!onTheWay.has(id)) onTheWay.set(id, retry(card).finally(() => onTheWay.delete(id)));
await onTheWay.get(id);
```

`has` aur `set` ke beech koi `await` nahi hai, isliye beech me koi nahi aa sakta.

**6. Purane pages.** Uski colleague ke paas nau baje ka page khula hai, us card ke button ke saath jo das baje chala gaya. Server card ka state dekhta hai, wo nahi jo page maanta tha.

## Aam galtiyan

- Button ko script se band kar diya, aur server ne us par bharosa kar liya.
- Billing ke jawab se pehle `sent` likh diya, to mana hua card list se gayab ho gaya aur uska bill kabhi nahi bana.
- `tries` sirf fail hone par badhta hai, aur support use billing ke log se mila nahi paata.

## Ye kya nahi sambhaalta

Hamare server ki do copies hon, ya billing ke jawab aur hamare note ke beech crash ho, to `Map` kaam nahi aata. Tab billing ko khud pehchaanna hoga ki card dobara aaya hai: unse aisi key maango jise wo compare karein.

## Poora solution

[[code-tabs]]
