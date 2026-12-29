## Idea

Do systems humein ek hi bag ke baare me batate hain, aur koi doosre ka intezaar nahi karta. Isliye result me anjaan bag ka naam hona error nahi hai; wo bas jaldi aa gaya. `404` lab se kehta hai "ye galat hai", aur wo haar maan leta hai. `202` kehta hai "mil gaya, jab ho sakega poora karunga". Uske baad result **hamari** zimmedari hai. Use rukne ki jagah chahiye, koi jo use nikaale, aur ek list jisme support dekh sake ki kya bahut der se ruka hai.

## Ek-ek kadam

**1. Har bag ki ek list.** `waiting` bag se uske saare results tak jaata hai. Ek bag ke kai results aate hain, isliye har bag ki ek hi jagah hoti to aakhri ke siva sab kho jaate.

**2. Bag aata hai aur apna saamaan leta hai.** `POST /bags` bag jodta hai, phir ruke hue results unke kram me, phir entry hata deta hai. Bag naya tha ya nahi, ye `addBag` khud batata hai, isliye alag se dekhna nahi padta.

**3. Dekhne aur rakhne ke beech ka gap.** `findBag` 60 ms leta hai. Itne me bag aa sakta hai, `waiting` me dekh sakta hai, kuch na paakar kaam khatam kar sakta hai. Phir result us bag ke liye rakha jaata hai jo pehle se wahan hai, aur use lene koi nahi aayega. Ilaaj: ek waqt me ek hi kaam chale.

```js
const mine = last.then(work);
last = mine.catch(() => {});
```

Doosra achha tareeka: pehle result ko `waiting` me rakho, phir bag dhoondho, aur bag mil jaaye to use wapas nikaal lo.

**4. Har `id` ek baar.** Ruke hue results ke liye bhi ye likha jaata hai. Lab sabse zyada tab dohrata hai jab use pakka jawab nahi milta.

## Aam galtiyan

- Result se khaali bag bana dena. Baad me camp ki sheet ko bina camp wala bag milta hai, aur result me galat number aisa bag bana deta hai jo hai hi nahi.
- `404` dena, is ummeed me ki lab kaafi der tak koshish karega.
- Ruke hue results ki list na hona. Galat likha bag number hamesha ruka rehta hai; support se kaho ki do din se purana sab kuch dekhe.

## Poora solution

[[code-tabs]]
