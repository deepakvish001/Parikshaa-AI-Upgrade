## Idea

Do company ek hi second par secret nahi badal sakti. Dono badlaavon ke beech ek side ab bhi purane se sign karti hai. Isliye lene wala **thode samay tak dono** maanta hai: pehle hum naya secret jaante hain, phir bhejne wala badalta hai, phir purana khatam hota hai. Kisi ko raat bhar jaagna nahi padta, aur koi message nahi khota.

## Ek-ek kadam

**1. "Abhi kya chalta hai" ek hi jagah.** `secretsNow()` file padhta hai aur us old secret ko chhod deta hai jiska din poora ho chuka. Har route yahi use karta hai, isliye koi route samay dekhna bhool nahi sakta.

**2. Badlaav.** Current secret `old` me chala jaata hai, apne ant ke samay aur 0 wale counter ke saath. `old` me pehle jo tha uske upar likh diya jaata hai, isliye teen kabhi nahi hote.

**3. Doosri baar dabana.** `409` na ho to naya secret khud apna old ban jaata, aur asli old gayab ho jaata. Collector ab bhi usi se sign karta hai: pichle saal wali galti phir se, bas behtar chhupi hui.

**4. Pehle current aazmao.** `events` sirf us message par badhta hai jise old secret chahiye. Treasurer Sunday shaam ye number dekhte hain. Wo badhna band ho gaya to collector badal chuka hai.

**5. Abhi khatam karna.** Clerk old secret jaanta hai. Collector ke badalte hi `DELETE` darwaza band kar deta hai, 24 ghante ka intezaar kiye bina.

## Aam galtiyan

- Samay ko `setTimeout` me rakhna: restart use bhool jaata hai, aur old secret hamesha zinda rehta hai.
- "Madad ke liye" `GET /office/secret` me secret dikhana. Phir wo browser, screenshot aur log me pada rehta hai.

## Customer se kya kahein

"Shanivaar ko naya secret daaliye. Purana Sunday 20:30 tak chalega. Counter ruk jaaye to *End now* dabaiye. Collector tab tak taiyaar na ho to 20:30 se pehle hume call kijiye."

## Poora solution

[[code-tabs]]
