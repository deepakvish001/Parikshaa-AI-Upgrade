Har wagon ko uske aakhri status se ek lane mein daalo, aur wo status words batao jo koi nahi jaanta.

Ek fertiliser depot har subah railway ki status feed se tay karta hai ki mazdoor kaunse wagon khaali karenge. Ek raat feed mein naya word aaya, program ruk gaya, aur plan nahi bana. Aur naye word bhi aa sakte hain.

**`plan(events, lanes)` likho.**

- `events` raat ki list hai, sabse purana pehle. Har event mein `wagon` aur `status` hai. Ek wagon kai baar aa sakta hai; uski lane sirf uska **aakhri** event tay karta hai.
- `lanes` ek dict hai: har jaane hue status se, capital letters mein, uski lane, jaise `{"ARRIVED": "unload", "MOVING": "wait"}`.

Rules:

1. Status compare karne se pehle dono sire ke space hatao aur use capital letters mein badlo: `" arrived"` wahi jaana hua `ARRIVED` hai.
2. Wagon ka aakhri status `lanes` mein nahi hai to uski lane `"ask"` hai. Uske pehle wale status par wapas mat jao.

**Ek dict return karo:**

- `lanes`: `events` ke har wagon se uski lane;
- `new`: poori raat ke har anjaan status ki ek entry, chahe wagon ab aage badh chuka ho, usi order mein jisme ye word pehli baar aaye. Entry mein `status` (upar jaisa saaf kiya hua), `wagons` (kitne **alag** wagon ka ye status raha) aur `first` (sabse pehla wagon jiska ye status tha) hain.
