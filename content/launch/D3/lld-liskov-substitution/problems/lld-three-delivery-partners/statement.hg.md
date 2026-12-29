**Teen partners `CyclePartner`, `VanPartner` aur `DronePartner` ko theek karo, aur `Dispatcher` likho**, jo har parcel ko sabse saste partner ke saath bhejta hai.

`Partner` interface diya hua hai. Uska vaada `1` se `20000` grams ke **har** parcel aur `1` se `60` km ke har raaste ke liye hai:

- `quote(grams, km)`: daam poore **rupaye** mein, kam se kam `1`. Ye kabhi mana nahi karta aur kuch nahi badalta.
- `book(id, grams, km)`: true, aur `due()` quote jitna badhta hai. `id` is partner ke paas pehle se booked ho to false return karta hai aur kuch nahi badalta.
- `cancel(id)`: true, aur `due()` theek utna ghatta hai jitna us booking ne joda tha; id phir khaali hai. Jo id booked nahi uske liye false.
- `due()`: saari khuli bookings ke rupaye.

Daam, constructor mein koi parameter nahi:

- Cycle: ek trip mein `5000` grams tak jaata hai, aur bhaari parcel kai trips mein jaata hai. Har trip `10 + 2 * km` ki hai.
- Van: `60 + km`, aur har shuru hue kilogram (1000 grams) ke `4`. `2000` grams se kam ka parcel `2000` wale jaisa gina jaata hai.
- Drone: har shuru hue 20 km ke `2550` **paise** aur har gram ka `1` paisa. Jod ko upar round karke poore rupaye banate hain.

`Dispatcher()` mein ye hain:

- `addPartner(name, partner)`: naam har baar naya hota hai.
- `send(id, grams, km)`: sabse kam quote wale partner ko book karta hai, barabari par jo pehle joda gaya, aur uska naam return karta hai. Koi partner na ho, ya `id` bheja ja chuka ho aur cancel na hua ho, chahe kisi ke bhi saath, to `"-"` return karta hai aur kuch nahi karta.
- `cancel(id)`: jis partner ke paas parcel hai uske saath cancel karta hai aur true return karta hai; jo id raaste mein nahi uske liye false.
- `total()`: saare partners ke `due()` ka jod.

Tumhare hisse mein purane partners hain. Har ek vaade se zyada maangta hai ya kam lautata hai. Program ke paas apna ek partner hai, `Walker`, aur ek test jo wo har partner par chalata hai.

Python mein method ka naam `add_partner` hai.
