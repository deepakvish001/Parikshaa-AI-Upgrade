Frozen matar bechne wali ek company ke 900 refrigerated trucks hain. Hamara program ek raat band tha, aur ab map dikhata hai ki trucks ghanton pehle kahan the: GPS messages queue mein pade hain. Operations head ka ek hi sawaal hai: "Ye phir kab sahi hoga?" "Average mein hum trucks se tez hain" se koi madad nahi hui, kyunki trucks din mein raat se kahin zyada bhejte hain.

**`minutes_until_empty(waiting, arriving, workers, each, start)` likho.**

- `waiting`: abhi queue mein kitne messages hain;
- `arriving`: 24 poore numbers; jo ghanta `h` baje shuru hota hai, usme **har minute** `arriving[h]` messages aate hain. Har din same hai;
- `workers` aur `each`: har worker ek minute mein `each` messages nipatata hai, yaani sab milkar `workers * each`;
- `start`: abhi theek `start` baje hain, 0 se 23.

Har minute mein pehle us minute ke naye messages queue mein judte hain; phir workers jitne ho sake nipatate hain, par jitne hain usse zyada kabhi nahi. Return karo ki kitne minute baad queue kisi minute ke ant mein **pehli** baar khaali hogi. Agar `waiting` 0 hai, to `0` return karo. Agar queue **kabhi** khaali nahi hogi, to `None` return karo.

Isme saalon lag sakte hain. Ek ek minute mat chalo.
