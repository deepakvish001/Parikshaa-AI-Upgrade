Messages ki queue aise nipatao ki ek kharab message baaki ko kabhi na rok sake.

Ek fish exporter ka truck map raat ke 2 baje se ruka raha. Ek box ne temperature `"-1x8"` bheja tha; hamara program us message par gira, phir shuru hua, aur subah tak girta raha.

**`drain(queue, handle, max_tries)` likho.** `queue` messages ka `collections.deque` hai (har message ek dict, apne `id` ke saath), sabse purana baayein. Aage wala message lo aur `handle(message)` call karo:

- Return kare: message ho gaya aur queue se nikal gaya.
- `Unreadable` raise kare: ye kabhi nahi chalega. Message turant dead letters mein jaata hai.
- `Down` raise kare: service khud band hai. Message ko wapas **aage** rakho aur ruk jao. Ye call try nahi hai.
- **Koi aur** exception raise kare (`Busy`, `KeyError`, …): baad mein chal sakta hai. Message queue ke **peeche** jaata hai, ya dead letters mein, agar ye uska try number `max_tries` tha.

Tab tak chalo jab tak queue khaali na ho ya service down na ho.

**Dead letters return karo, jis kram mein bane**, har ek dict:

- `message`: message bilkul waisa jaisa aaya tha;
- `tries`: use kitne try mile, aakhri wala bhi gin kar;
- `reason`: uske aakhri exception ki class ka naam, `type(e).__name__`.
