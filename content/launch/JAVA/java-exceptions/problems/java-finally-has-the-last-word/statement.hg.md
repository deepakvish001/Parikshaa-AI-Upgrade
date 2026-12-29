`static int wash(Washer m, int clothes)` likho: washing machine ka door lock karo, ek baar spin karo, aur jo bhi ho use saaf chhodo.

`Washer` methods: `lock()` door band aur lock; `spin(clothes)` dhota hai, chale minutes meter mein jodta hai aur throw kar sakta hai; `meter()` minutes deta hai; `reset()` meter 0; `unlock()` door kholta hai.

- Spin chale: is wash ke meter minutes lautaao.
- `spin` `IllegalStateException` (bahut kapde) throw kare: `-1` lautaao.
- `spin` `PowerCut` throw kare: handle mat karo; caller karega.

**Teeno** cases mein method khatam hone par meter 0 aur door khula ho.
