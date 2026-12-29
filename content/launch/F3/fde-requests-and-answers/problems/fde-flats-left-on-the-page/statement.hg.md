Builder ke system ke ek jawab ke baad project ke page par bache flats ka kaunsa number dikhna chahiye, ye tay karo.

Property portal "12 flats left" dikhata hai aur builder ke sales system se har ghante poochta hai. Kal raat kai pages par "0 flats left" dikha, jabki kuch bika nahi tha: builder ke system ki marammat chal rahi thi.

**`page_after(old, status, body)` likho.**

- `old`: page par abhi ka number, ya `None` jab page par abhi koi number na ho.
- `status` aur `body`: builder ke system ka ek jawab.

**Wo number return karo jo page ko ab dikhana hai:**

- `status` `200` hai: `body` JSON text hai, jaise `{"available": 12}`. Wahi number return karo.
- `status` `404` hai: builder ne project hata diya hai. `None` return karo.
- koi bhi doosra `status`: system jawab nahi de paaya. `old` return karo, body kuch bhi kahe. Wo ek vaakya, web page, khaali ya JSON ho sakti hai.

Aas paas ka program ek ke baad ek ghante chalata hai aur har ghante ke baad ka page print karta hai.
