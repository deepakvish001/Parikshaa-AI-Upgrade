## Samasya

**Type ki hui line ko filters aur search words mein badlo, aur milne wale parts kaam ke order mein do.**

```text
Input
1
{"parts": [{"code": "K210", "name": "Oil filter", "note": "spin-on", "fits": ["575", "475"], "price": 32000}, {"code": "K215", "name": "Oil filter long", "note": "used, tested", "fits": ["575"], "price": 15000}, {"code": "A118", "name": "Filter cover", "note": "for oil side", "fits": ["575"], "price": 9000}, {"code": "K300", "name": "Oil filter", "note": "heavy", "fits": ["5750"], "price": 41000}], "limit": 10, "queries": ["oil fil fits:575 -used", "OIL FILTER"]}

Output
[{"codes": ["K210", "A118"], "found": 2}, {"codes": ["K215", "K210", "K300", "A118"], "found": 4}]
```

Sample 1 mein kisaan ko pehle `K210` milta hai, 5 points, aur phir cover `A118`, 3 points. Used filter aur doosre model wala kabhi nahi dikhte.

## Samasya samjho

- Search words adhoore ho sakte hain; bahar karne wale words aur models poore hone chahiye.
- Price paisa mein hai, `max:` rupaye mein.
- `found` Harpreet ko batata hai ki kul kitne hain, chahe use sirf `limit` hi dikhein.

> **Note:** Aisi line design karne se pehle poocho ki dukaan aam din mein kya type karti hai. Bees asli queries ranking ki behas se zyada tay karti hain.

## Hal tak pahuncho

### Example 1: `us` search word ki tarah aur `-us` bahar karne ke liye

Parts hain "USHA pump" aur "Used shoe". Query `us` dono dhoondti hai, kyunki dono mein usse shuru hone wala word hai. Query `-us` kisi ko nahi hataati: koi word theek `us` nahi hai. Adhoora word zyada dhoonde to turant sudhar jaata hai, par adhoora word parts chhupa de to kisi ko pata nahi chalta.

**Kyun ye example?** Wahi do letters do tarah se kaam karte hain, aur iski wajah hai.

### Brute force

Query ke har tukde ke liye saare parts par ek chakkar, bahar karo ya points jodo, aur ant mein teen baar sort karo. Kuch hazaar parts mein chal jaata hai, par rules bahut se loops mein bikhre rehte hain.

### Optimal

Line ko ek baar words, bans, models aur sabse chhote maximum mein padho. Har part ko poora parkho: price, models, bans, phir har word ke points, jahan ek zero matlab match nahi. Minus points, price aur code ki triple se sort karo, gino, aur kaato.

## Code likho

Input padho, `search` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(p · q · w + m log m) for p parts, q search words, w words in a part and m matches hai aur extra space O(p + w) hai.

Aam galti: Name ke text par `in` lagana. `oil` `coil` ke andar hai, aur kisaan ko ignition ka part mil jaata hai.

**Pehle line samjho, phir har part ko ek baar parkho, aur list sabse ant mein kaato.**
