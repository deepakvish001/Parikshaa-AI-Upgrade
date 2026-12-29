Class `Bus<E>` likho, jo type `E` ke events **topic** ke hisaab se listeners tak pahunchaye. `void on(T event)` wala interface `Listener<T>` diya hua hai.

- `boolean subscribe(String topic, Listener<? super E> l)`: `l` topic ki list ke ant mein. Wahi object pehle se ho to kuch mat badlo, `false`.
- `boolean unsubscribe(String topic, Listener<? super E> l)`: `l` hatao; list mein na tha to `false`.
- `int publish(String topic, E event)`: **call shuru hone ke waqt** topic par jo listeners hain unka `on(event)` list order mein call karo, aur kitne call kiye wo lautaao.

Listener call hote waqt subscribe ya unsubscribe kar sakta hai; wo agle `publish` se ginta hai.

Program words ki ek aur numbers ki ek bus use karta hai, har stall ka ek `Listener<Object>` dono par. `once` naya listener jodta hai jo pehle event ke baad topic chhod deta hai. `relay` aisa jodta hai jo pehle event par nikal kar stall ka apna listener usi topic par subscribe karta hai.
