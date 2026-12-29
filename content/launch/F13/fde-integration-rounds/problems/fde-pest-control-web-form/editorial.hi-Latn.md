## Idea

Ek page ke brief me teen kaam chhupe hain: jo aaya use **check** karna, use doosre system ki bhasha me **badalna**, aur website wale customer ko kaam ka **jawab** dena. Achha raasta das line ka hai. Baaki lines is baare me hain ki calendar kya-kya keh sakta hai.

## Ek ghanta kaise lagayein

**1. Kuch likhne se pehle calendar ki table padho.** Wahan ki do baatein design tay karti hain: times *kisi kram me nahi* aate, aur aapki do calls ke beech koi time ja sakta hai.

**2. Pehle achha raasta.** Pincode → team → free times → visit. Chalao aur ek asli booking dekho. Interviewer ko paanch aadhe raaston se ek poora raasta zyada pasand hai.

**3. Phone ko ek hi baar saaf karo, darwaze par.**

```js
const phone = String(form.phone ?? "").replace(/\s/g, "").replace(/^\+91/, "");
```

Is line ke baad kisi ko spaces ke baare me nahi sochna padta.

**4. Pehle sort, phir baant do.** `"09:00"` jaise times ki lambai barabar hoti hai, isliye text ki tarah sort karna sahi hai, aur `time < "12:00"` bhi.

**5. Do calls ke beech race maano.** `GET /free` aur `POST /visits` ke beech koi aur visitor wahi button daba sakta hai. Calendar ka `409` failure nahi hai. Uska matlab hai "agla maango", isliye booking ek loop me hai.

**6. Baaki sab `502`.** Ek chhota function calls karta hai aur har anjaan status par error throw karta hai. Phir ek hi `catch` sabka jawab deta hai.

## Aam galtiyan

- `free[0]` le lena. Pehle example me chal jaata hai, phir 09:00 free hote hue customer ko 11:30 deta hai.
- Status dekhe bina `const { free = [] } = await answer.json()`. Tab down calendar bhara hua calendar lagta hai, aur company customer kho deti hai.
- Calendar ke `409` par haar maan lena, jabki teen aur times free hain.

## Ant me kya bolna hai

"Agar booking ka jawab raaste me kho gaya to hum 502 kehte hain, par visit ban chuki ho sakti hai. Main poochhunga ki calendar phone aur day se visit dhoondh sakta hai ya nahi." Ye kami khud bata dena ek aur feature se zyada keemti hai.

[[code-tabs]]
