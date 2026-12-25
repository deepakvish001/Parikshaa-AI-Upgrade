Bus depot ke enquiry desk wale clerk ke paas ek chhota notepad hai jisme `c` entries ki jagah hai. Entry mein ek key aur ek value hoti hai. Bhare notepad par nayi key aaye to ek purani entry bahar jaati hai: wo jo **sabse lambe time se use nahi hui**.

Entry **use** sirf tab hoti hai jab wo pehli baar likhi jaaye aur jab padhi jaaye. Jo key pehle se hai uski value badalna use **nahi** hai.

**Generic class `SmallCache<K, V>` likho:**

- `SmallCache(int capacity)`
- `V get(K key)` value return karta hai, ya key na ho to `null`. Maujood key ko padhna ek use hai.
- `K put(K key, V value)` value likhta hai. Key pehle se ho to sirf uski value badalti hai. Key nayi ho aur notepad bhara ho, to pehle sabse purane use wali entry hatao. Hatayi gayi key return karo, ya kuch na hata ho to `null`.
- `int size()` entries ki ginti deta hai.

Program ek saath do alag caches rakhta hai, dono ki capacity `c`: route number se platform (`SmallCache<Integer, Integer>`), aur driver ke naam se bus code (`SmallCache<String, String>`).
