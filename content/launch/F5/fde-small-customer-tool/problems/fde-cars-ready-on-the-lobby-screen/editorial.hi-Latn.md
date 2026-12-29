## Idea

Jo screen doosre system se poochhti hai uski char states hoti hain, ek nahi: poochh rahe hain, kuch mila, kuch nahi hai, fail hua. Developer ko "kuch nahi hai" aur "fail hua" ek jaise lagte hain, dono me table khaali. Screen padhne wale ke liye dono ulte hain: ek kehta hai "owner ko ghar bhejo", doosra kehta hai "tumhe pata nahi, isliye call karo".

## Ek-ek kadam

**1. Ek function jo sab kuch set kare.** `show` har baar sentence likhta hai, table bharta ya khaali karta hai, aur button dikhata ya chhupata hai. Kisi state me pichli state ka kuch nahi bachta: error ke neeche purani rows nahi, poochhte waqt button nahi.

**2. Poochhne se pehle batao ki poochh rahe ho.** `ask` ki pehli line `Asking the workshops…` dikhati hai. Tez line par ise koi nahi dekhta. Slow line par yahi khaali screen se fark hai.

**3. `fetch` 502 par fail nahi hota.** Wo tabhi throw karta hai jab jawab aaya hi nahi. Isliye status khud dekhna padta hai:

```js
if (!answer.ok) throw new Error(`The server answered ${answer.status}`);
```

**4. 200 bhi jhooth ho sakta hai.** Sign-in page status 200 ke saath aata hai aur HTML hai. `answer.json()` us par throw karta hai, aur wahi `catch` use pakad leta hai.

**5. Words padhne wale ke liye hain.** `ECONNREFUSED 10.2.0.7` lobby me kisi ke kaam ka nahi, aur anjaan logon ko network ke baare me batata hai. Wo console me jaata hai; screen batati hai ki karna kya hai.

**6. Naam ke liye `textContent`.** `Rao <& Sons>` naam ka owner waisa hi dikhta hai jaisa likha hai.

## Aam galtiyan

- `cars ?? []`: error ki body me `cars` nahi hota, to tooti line "No car is ready yet." ban jaati hai. Somvaar ko yahi hua tha.
- Table khaali kiye bina rows jodi jaati hain, aur har click list ko double karta hai.
- Pehli baar waiting text hai, `Ask again` ke click par nahi, to log paanch baar click karte hain.

## Customer se kya kahoge

"Ab screen khud batayegi jab use pata nahi hai. Tab aap workshop ko call karenge, aur tooti line ki wajah se koi ghar nahi bheja jaayega."

## Poora solution

[[code-tabs]]
