**`find_customer(patient, shop)` likho**: shop ka wo customer dhoondho jo yahi patient hai.

Opticians ki ek chain ne eye camp lagaya aur poochhti hai ki kaunse patients pehle se uske customer hain. Front desk pehle phone dekhta hai, phir email, phir name aur city saath mein.

`patient` ek dict hai, `shop` dicts ki list. Sab mein `id`, `phone`, `email`, `name` aur `city` hain, pehle se clean. `None` matlab field hai hi nahi.

Shuru mein poori shop list candidates hai. Teen step lo:

1. `phone`: wahi phone
2. `email`: wahi email
3. `name and city`: wahi name **aur** wahi city

Har step mein sirf bache hue candidates mein dekho:

- **theek ek** jamta hai: wahi customer hai, ruko;
- **do ya zyada** jamte hain: agle step ke candidates wahi hain;
- **koi nahi** jamta: candidates waise hi rehte hain.

Khaali field kabhi nahi jamta, doosre khaali field se bhi nahi. Step 3 ke liye dono taraf name aur city dono chahiye.

`how` aur `ids` wala dict **return karo**:

- customer mila: `how` us step ka naam hai (`"phone"`, `"email"` ya `"name and city"`), `ids` mein wahi ek id;
- nahi mila, par kisi step mein do ya zyada the: `how` hai `"ask"`, `ids` mein bache hue candidates, shop ke kram se;
- kisi step mein koi nahi mila: `how` hai `"new"`, `ids` khaali.
