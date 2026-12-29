## Idea

Sahi signature ek hi baat saabit karta hai: **likhne wala ye ek secret jaanta hai**. Purana code poochhta tha "hamare secrets me se koi bhi milta hai kya?" aur phir event apne baare me jo kahe wo maan leta tha. Isliye Palm Court ka secret har khaata khol deta tha. Hamara har customer utna taakatwar tha jitne sab milkar.

Sawaal ye hona chahiye: kya *isi* society ka secret milta hai, aur kya event sirf isi society ki baat karta hai?

## Ek-ek kadam

**1. Pehle daava, phir saboot.** `X-Pay-Society` par signature nahi hai, aur ajnabi wahan kuch bhi likh sakta hai. Usse nuksaan nahi, kyunki wo sirf chunta hai ki kaunsa secret aazmaana hai. Koi `nandanvan` likhe, to use Nandanvan ka secret chahiye.

**2. Do jagah, ek naam.** Saboot ke baad hum sender ko jaante hain. Event ka apna `society` usse milna chahiye. Na mile to jawab `403` hai: hum jaante hain aap kaun ho, par ye aap nahi kar sakte.

**3. Wo secret jo abhi hai hi nahi.** HMAC khaali secret ke saath bhi chalta hai, aur wo signature koi bhi nikaal sakta hai. `!secret` anjaan society aur adhoori society, dono ko ek hi line me pakadta hai.

**4. Teen case, ek jawab.** Anjaan naam par `404` dete, to koi bhi societies ki list ek-ek karke poochhkar hamare customer pata kar leta.

## Aam galtiyan

- Secret `event.society` se lena aur header na dekhna. Lookup surakshit hai, par dono naam alag ho sakte hain aur kisi ko pata nahi chalta.
- Saade object par `societies[name].secret`: anjaan naam throw karta hai, aur `constructor` par kuch mil jaata hai. `Map` ya `Object.hasOwn` me dono nahi hote.

## Customer se kya kahein

"₹90,000 wala payment kisi aise ne likha jiske paas Palm Court ka secret hai. Humne use aapke khaate se hata diya hai; Palm Court ko aaj naya secret milega."

## Poora solution

[[code-tabs]]
