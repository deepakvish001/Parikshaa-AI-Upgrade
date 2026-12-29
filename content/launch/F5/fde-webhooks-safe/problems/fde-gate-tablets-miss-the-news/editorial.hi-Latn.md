## Idea

Har koshish ke baad bhejne wale ke teen sawaal hote hain: pahuncha kya, **ab bhi pahunch sakta hai kya**, aur kab rukna hai? Jo gate restart ho raha hai wo `503` deta hai ya kuch nahi kehta; wahi message ek second baad chal sakta hai. Jo gate `400` kehta hai usne message padh liya aur use nahi chahiye; dasvi copy use zyada pasand nahi aayegi.

## Ek-ek kadam

**1. Body ek baar, signature har baar.** Event badalta nahi, isliye uska text ek hi baar banta hai. Samay koshish ka hota hai, isliye wo `tryOnce` ke andar hai, aur uske saath signature bhi. Ek hi baar bana signature doosri koshish par 1,000 ms purana hota hai, aur gate use replay maankar phenk deta hai.

**2. Intezaar ki limit.** Jo server kuch bolta hi nahi, uspar akela `fetch` minuton ruka rehta hai. `AbortSignal.timeout(300)` use khatam karta hai. Ye ant aur toota connection dono error bankar aate hain, aur dono ka matlab "no answer" hai.

**3. Peeche nahi jaana.** Aam taur par `fetch` `302` ke peeche jaata hai, `POST` ko `GET` bana deta hai, koi page `200` ke saath paata hai, aur hum "delivered" likh dete. `redirect: "manual"` khud `302` dikhata hai.

**4. Badhte intezaar, aur ek ant.** 1, 4 aur 16 second restart hote system ko jagah dete hain. Teen intezaar, chaar koshish: ant ka sawaal pause se pehle hai, isliye aakhri ke baad koi nahi rukta.

**5. Har koshish par wahi id.** "No answer" ka matlab "nahi mila" nahi hai. Ho sakta hai gate ne kaam kar diya ho aur jawab raste me kho gaya ho. `X-Event-Id` se wo dekh sakta hai ki ye uske paas pehle se hai.

## Aam galtiyan

- `if (!answer.ok) retry`: ye `400` par bhi thokta rehta hai.
- Chhodne ke baad event ko bhool jaana. Yahan bulane wale ko state aur aakhri status milta hai; kaam par wo ek list me jaata hai jise koi insaan dekhta hai.

## Customer se kya kahein

"Aapka gate 20 second se kam ke liye gaya, to kisi ko pata nahi chalta. Uske baad hum dikhate hain ki kaunse pass nahi pahunche, aur kyun."

## Poora solution

[[code-tabs]]
