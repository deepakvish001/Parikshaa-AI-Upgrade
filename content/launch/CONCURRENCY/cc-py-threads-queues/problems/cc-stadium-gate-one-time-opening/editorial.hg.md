## Samasya

**Gate waiting threads ko hamesha ke liye ya sirf ek baar kaise andar leta hai?**

```text
Input   Output
1 4     0 1
a 1     0 2
a 1     2 0
o 1     1 0
a 1
```

Gate band hai, isliye pehle do fans wait karte hain. `open_gate` flag upar karta hai aur dono andar; teesre ko flag upar dikhta hai, wo wait karta hi nahi.

## Samasya samjho

- Output ki har line ek gate ki hai: is step mein kaun andar gaya, aur kaun abhi bahar hai.
- Ek baar wali entry ke baad gate khula nahi rehna chahiye.
- Khula gate `let_waiting_in` ke baad bhi khula rehta hai.

> **Note:** jaage hue fan ko flag dobara check nahi karna chahiye.

## Hal tak pahuncho

### Example 1: ek pal ke liye khula gate

Teen fans gate 1 par aakar `wait` call karte hain. Guard `let_waiting_in` call karta hai: flag neeche hai, to wo `set` karta hai jo teeno ko jagata hai, aur phir `clear`. Teeno andar. Chautha fan aata hai, flag neeche paata hai aur wait karta hai.

**Kyun ye example?** isse dikhta hai ki bheed ko jagana aur gate band rakhna do alag steps hain.

### Brute force

Threads ke bina ek flag aur waiting fans ki ginti rakh kar numbers haath se badal sakte ho. Output sahi aata hai par asli waiting nahi hoti, aur asli fans threads hain jinhe bulaye jaane tak sona hai.

### Optimal

`Event` dono kaam pehle se karta hai. Flag upar ho to `wait` turant return karta hai, warna sota hai. `set` flag upar karke har sone wale ko jagata hai; `clear` flag neeche karta hai. `set` se jaaga thread `wait` se return karta hai chahe chalne tak flag phir neeche ho. Isliye ek baar wali entry hai `set` phir `clear`, sirf jab gate band ho.

## Code likho

Ek `Gate` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(g + q) hai.

Aam galti: `while not event.is_set(): event.wait()` likhna, jo jaage fan ko wapas sula deta hai.

**Event yaad rakhta hai ki wo set hai, aur `set` un sab tak pahunchta hai jo pehle se wait kar rahe hain.**
