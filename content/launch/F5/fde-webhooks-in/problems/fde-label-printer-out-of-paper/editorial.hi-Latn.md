## Idea

Webhook ke jawab ka matlab hai "mil gaya", "ho gaya" nahi. Bhejne wala ek-do second rukta hai aur phir delivery ko fail maan leta hai, chahe hamara kaam chal raha ho. Wo dobara bhejta hai, aur kaam do baar hota hai. Isliye **event lo, jawab do, phir kaam karo**, ek aisi queue me jiska jawab intezaar nahi karta. `202` theek isi ke liye hai: le liya, abhi poora nahi hua.

## Ek-ek kadam

**1. Dekho, queue me daalo, jawab do.** `bags` jaanchna jaldi hota hai aur jawab se pehle aata hai: `202` ke baad "wo galat tha" koi nahi sun sakta.

**2. Ek variable me queue.** `last` ek promise hai jo ab tak ke saare labels hone par poora hota hai. Har naya label uske sire par lagta hai:

```js
last = last.then(() => print(bag)).catch(/* say so */);
```

Ye saare events ke liye ek hi hai, isliye doosra event pehle ke peeche khada hota hai. Route ke andar ka loop printer par doosri line bana deta, aur printer use mana kar deta hai.

**3. Har label ka `catch`.** Ye do kaam karta hai. Kharaab label ke baad chain aage chalti hai, aur koi rejection akela nahi rehta. Jis rejection ko koi nahi sambhaalta wo Node program ko band kar deta hai, aur saath me poori queue ko.

Yahan promise ka intezaar koi nahi karta, isliye failure ka pata tabhi chalega jab hum use likhein.

## Aam galtiyan

- Route me `await`, "ek second hi to lagta hai". Paper khatam hone tak hi ek second lagta hai.
- `bags.forEach((bag) => print(bag))`: sab ek saath, aur sirf pehla label nikalta hai.
- Queue memory me hai. Program ruk jaaye to labels kho jaate hain, **jabki humne `202` keh diya tha**. Jab isse nuksaan ho, to jawab se pehle event ko file ya table me likho aur wahan se kaam karo.

## Poora solution

[[code-tabs]]
