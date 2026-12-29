Eye camp ke baad opticians ki ek chain jaanna chahti hai ki camp ke kaunse patients pehle se uske customer hain. Manager batata hai ki front desk kaise karta hai: "Hum phone dekhte hain. Us se baat na bane to email. Aur us se bhi na bane to name aur city saath mein."

**`find_customer(patient, shop)` likho.** `patient` ek dict hai aur `shop` dicts ki list. Sab mein `id`, `phone`, `email`, `name` aur `city` hain. Fields pehle se clean hain; `None` matlab field hai hi nahi.

Shuru mein poori shop list candidates hai, aur teen step lo:

1. `phone`: wahi phone
2. `email`: wahi email
3. `name and city`: wahi name **aur** wahi city

Har step mein sirf un candidates mein dekho jo abhi bache hain:

- un mein se **theek ek** jamta hai: wahi customer hai, yahin ruko;
- **do ya zyada** jamte hain: agle step ke liye wahi candidates ban jaate hain;
- **koi nahi** jamta: is step se kuch pata nahi chala, aur candidates waise hi rehte hain.

Khaali field kabhi nahi jamta, doosre khaali field se bhi nahi. Patient ya customer mein name ya city nahi hai to step 3 nahi jamta.

Ek dict return karo jisme `how` aur `ids` hon:

- customer mil gaya: `how` us step ka naam hai (`"phone"`, `"email"` ya `"name and city"`), `ids` mein wahi ek id;
- step khatam ho gaye, aur kisi step mein do ya zyada mile the: `how` hai `"ask"`, aur `ids` mein bache hue candidates, shop list ke kram se;
- kisi step mein koi nahi mila: `how` hai `"new"`, aur `ids` khaali hai.
