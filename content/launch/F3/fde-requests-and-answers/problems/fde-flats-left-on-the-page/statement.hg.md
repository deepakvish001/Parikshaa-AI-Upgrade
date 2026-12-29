Ek property portal har project ke page par "12 flats left" dikhata hai. Ye number builder ke sales system se aata hai, jise portal har ghante poochta hai. Kal raat 60 projects par do ghante tak "0 flats left" dikha, jabki kuch bika nahi tha: builder ke system ki marammat chal rahi thi.

**`page_after(old, status, body)` likho.** Ise page par abhi ka number `old` milta hai (page par abhi koi number na ho to `None`), aur builder ke system ka ek jawab. Ye wo number lautata hai jo page ko ab dikhana hai:

- `status` `200` hai: `body` JSON text hai, jaise `{"available": 12}`. Wahi number return karo.
- `status` `404` hai: builder ne project hata diya hai. `None` return karo.
- koi bhi doosra `status`: builder ka system jawab nahi de paaya. `old` return karo, body kuch bhi kahe. Aisi body ek vaakya, web page, khaali ya JSON ho sakti hai.

Function ke aas paas ka program ek ke baad ek ghante chalata hai aur har ghante ke baad ka page print karta hai.
