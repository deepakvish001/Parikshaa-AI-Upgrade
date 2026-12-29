Nikaalo ki kitne minute baad messages ki queue khaali hogi, jabki har ghante alag raftaar se naye messages aate hain.

Frozen food company ka truck map ghanton peeche hai, kyunki hamara program ek raat band tha. Operations head poochta hai ki wo kab sahi hoga. Average se madad nahi milti: trucks din mein kahin zyada bhejte hain.

**`minutes_until_empty(waiting, arriving, workers, each, start)` likho.**

- `waiting`: abhi queue mein kitne messages hain;
- `arriving`: 24 poore numbers; jo ghanta `h` baje shuru hota hai, usme **har minute** `arriving[h]` messages aate hain, har din same;
- `workers` aur `each`: sab workers milkar ek minute mein `workers * each` messages nipatate hain;
- `start`: abhi theek `start` baje hain, 0 se 23.

Har minute mein pehle naye messages judte hain. Phir workers jitne ho sake nipatate hain, par jitne hain usse zyada kabhi nahi.

**Return karo ki kitne minute baad queue kisi minute ke ant mein pehli baar khaali hogi.** `waiting` 0 ho to `0` return karo. Queue **kabhi** khaali na ho to `None` return karo.

Isme saalon lag sakte hain: ek ek minute mat chalo.
