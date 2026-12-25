Ek gaon ka mela apne stalls ko messages bhejta hai. Ek bus words le jaati hai, doosri numbers, aur har message ek **topic** par jaata hai.

**Class `Bus<E>` likho** jiske events `E` type ke hain. Interface `Listener<T>` jisme `void on(T event)` hai, diya hua hai.

- `boolean subscribe(String topic, Listener<? super E> l)` topic ki list ke ant mein `l` jodta hai. Agar wahi object pehle se list par hai to kuch mat badlo aur `false` return karo.
- `boolean unsubscribe(String topic, Listener<? super E> l)` `l` ko topic se hatata hai. Agar wo list par nahi tha to `false` return karo.
- `int publish(String topic, E event)` un listeners ka `on(event)` call karta hai jo **call shuru hote waqt** topic par hain, list ke order mein, aur batata hai ki kitne call hue.

Listener call ke beech mein subscribe ya unsubscribe kar sakta hai. Aisa badlaav agle `publish` se hi gina jaata hai.

Class ke aas paas ka program likha hua hai. Har stall ka ek `Listener<Object>` hai, jo dono buses par chalta hai. `once` ek naya listener jodta hai jo pehle event ke baad topic chhod deta hai. `relay` ek naya listener jodta hai jo pehle event par khud hat jaata hai aur stall ke apne listener ko usi topic par subscribe kar deta hai.
