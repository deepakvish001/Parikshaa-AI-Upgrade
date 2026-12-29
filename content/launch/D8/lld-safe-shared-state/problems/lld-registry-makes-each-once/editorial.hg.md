## Samasya

**Har service ek hi baar banao, jab pehli baar maangi jaaye, kai threads saath maangein tab bhi.**

```text
Input         Output
7             0
size          mail#1
get mail      mail#1
get mail      1
size          yes
forget mail   no
forget mail   mail#2
get mail
```

mail service pehle `get` se banti hai. `forget` use hata deta hai, isliye teesri `mail#2` hai.

## Samasya samjho

- "Dekho" aur "banao" saath ke hain, isliye ek hi lock dono ko dhake.
- Banana slow hai, isliye wo lock sirf ek key ka ho.
- Exception slot ko khaali chhodta hai, aur khaali slot matlab "phir koshish karo".

> **Note:** Thread-safe map apni har call ko safe banata hai, lagataar do calls ko nahi.

## Hal tak pahuncho

### Example 1: do threads ko wahi printer chahiye

Thread A printer ka khaali slot leta hai, lock karta hai aur banana shuru karta hai. Thread B ko wahi slot milta hai aur wo wait karta hai. Thread C ko scanner chahiye: slot alag hai, isliye wo turant shuru karta hai. A printer rakhkar lock chhodta hai. B slot mein dekhta hai, bhara paata hai, aur wahi object leta hai.

**Kyun ye example?** Isse dikhta hai ki B wait karta hai aur C nahi.

### Brute force

`get` ko synchronized banao. Har service ek baar banti hai. Par slow service bante waqt sab wait karte hain, wo bhi jinhe kab ki taiyaar service chahiye.

### Optimal

Do hisson mein karo. Pehle `computeIfAbsent` har key ko ek chhota `Slot` deta hai, jise banane mein kuch nahi lagta. Phir slot ko lock karke usme dekhte hain, aur khaali ho to bharte hain. Ye shape jaldi wale saanjhe kaam, yaani slot dhoondhna, ko slow private kaam, yaani use bharna, se alag karti hai. Slot service banne se pehle hi rakha jaata hai, isliye ek key ke saare threads ek hi lock par milte hain.

```text
  ServiceRegistry                       Slot (private)
  slots: key -> slot  ----------- 0..*  service, or nothing yet
  get(key)                              its lock: one maker at a time
  forget(key), size()
       |
       | calls when a slot is empty
       v
  «interface» Maker  ------------->  Service
  make(key)                          label
```

## Code likho

Ek `ServiceRegistry` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a call besides the making hai aur extra space O(n) hai.

Aam galti: Maker ko `computeIfAbsent` ke andar call karna. Har service ek hi baar banti hai, par map us waqt apni table ke ek hisse par lock rakhta hai, aur doosri keys usi hisse mein ho sakti hain. `a` aur `q` hain.

**Slot turant share karo, aur slow kaam uske andar karo.**
