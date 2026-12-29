Har subah ek fertiliser depot railway ki status feed dekhkar tay karta hai ki mazdoor kaunse wagon khaali karenge. Ek raat feed mein aisa word aaya jo depot mein kisi ne pehle nahi dekha tha. Program ruk gaya, 180 wagon ka plan nahi bana, aur saath mazdoor baithe rahe. Railway kehti hai ki aur naye word bhi aa sakte hain.

**`plan(events, lanes)` likho.**

- `events` raat ki list hai, time ke order mein, sabse purana pehle. Har event mein `wagon` aur `status` hai. Ek wagon kai baar aa sakta hai; wo kahan jaayega ye sirf uska **aakhri** event tay karta hai.
- `lanes` ek dict hai: depot jo status jaanta hai, har ek se uski lane, jaise `{"ARRIVED": "unload", "MOVING": "wait"}`. Iski keys capital letters mein hain.

Status compare karne se pehle dono sire ke space hatao aur use capital letters mein badlo: `" arrived"` wahi jaana hua `ARRIVED` hai, naya word nahi.

Agar wagon ka aakhri status `lanes` mein nahi hai, to uski lane `"ask"` hai: koi insaan railway ko phone karega. Andaaza mat lagao, aur wagon ke pehle wale status par wapas mat jao.

Ek dict return karo:

- `lanes`: `events` ke har wagon se uski lane;
- `new`: poori raat ke har anjaan status ki ek entry, chahe wagon ab aage badh chuka ho. Order wahi jisme ye word pehli baar aaye. Entry mein `status` (upar jaisa saaf kiya hua), `wagons` (kitne **alag** wagon ka ye status raha) aur `first` (sabse pehla wagon jiska ye status tha) hain.
