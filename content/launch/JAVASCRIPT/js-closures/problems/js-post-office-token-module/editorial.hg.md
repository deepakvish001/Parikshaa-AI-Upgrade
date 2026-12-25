## Samasya

**Kai counters ek token number share karein aur har ek apni queue rakhe, aur bahar kuch khula na ho, ye kaise hoga?**

```text
Input   Output
2 2 7   101
b 1 5   102
b 2 7   103
b 1 4   -1
b 1 9   9
l 1     101
s 1     102
s 2     3
```

Dono counters ek hi number se token lete hain, isliye bookings ko `101`, `102` aur `103` milte hain. Weight 9 aane par counter 1 par pehle se do parcels hain, isliye wo mana hota hai. Uska load 5 + 4 = 9 hai.

## Samasya samjho

- `issued()` sirf diye gaye tokens ginta hai; mana kiya gaya parcel nahi ginta.
- `x` objects par nayi properties likhta hai. Wo local variable tak kabhi nahi pahunch sakta.
- Functions bina object ke bulaye jaate hain, isliye `this` counter nahi hota.

> **Note:** variable kahan declare hua hai, usi se tay hota hai ki use kaun share karega.

## Hal tak pahuncho

### Example 1: do counters, ek machine

Counters A aur B kholo jinka `cap` 3 hai. A weight 2 book karta hai aur `101` paata hai. B weight 6 book karta hai aur `102` paata hai. A weight 1 book karta hai aur `103` paata hai. A send karta hai to `101` milta hai, aur ab uska load 1 hai. B ka load ab bhi 6 hai.

**Kyun ye example?** token number dono counters ke liye aage badha, jabki har queue akeli chali.

### Brute force

Saari bookings counter number ke saath ek list mein rakho, aur har `send` aur `load` par use scan karo. Answers sahi aate hain, par har operation ko 20000 bookings tak dekhni pad sakti hain.

### Optimal

Module ek function hai jo ek baar chalta hai aur object return karta hai. Uska local variable `given` tab tak zinda rehta hai jab tak returned functions hain, aur bahar ka code uska naam nahi le sakta. `openCounter` apne andar `queue` aur `weight` declare karta hai, isliye har call nayi jodi banati hai. Returned functions in variables ko seedha padhte hain, `this` se nahi, isliye object se nikaalne par bhi chalte hain. Weight ka running total rakhne se `load` turant milta hai.

## Code likho

Ek `PostOffice` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * cap) hai aur extra space O(k * cap) hai.

Aam galti: queue ko property banana, jaise `counter.queue`. Phir bahar ka program use badal sakta hai aur parcels kho jaate hain.

**Har variable us level par declare karo jise use share karna hai.**
