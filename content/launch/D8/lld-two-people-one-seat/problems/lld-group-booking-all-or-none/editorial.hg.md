## Samasya

**Kai seats ek hi step mein book karo, jab har seat ka apna lock ho.**

```text
Input              Output
6                  ok
hall a1 a2 a3      taken
book meera a3 a1   meera - meera
book ravi a1 a2    unknown
show               ok
book tara a9
book tara a2
```

Meera ko `a3` aur `a1` saath milti hain. Ravi ko bhi `a1` chahiye, isliye use mana hota hai aur `a2` khaali rehti hai. `a9` unknown hai, aur tara ko `a2` milti hai.

## Samasya samjho

- Pehli seat dene se pehle saari seats dekhi jaati hain.
- Payment ke waqt lock band rehte hain, isliye beech mein koi seat nahi le sakta.
- Sirf wanted seats lock hoti hain, isliye baaki groups chalte rehte hain.

> **Note:** Threads ka wo ghera jisme har ek agle ka intezaar kare, deadlock kehlata hai.

## Hal tak pahuncho

### Example 1: seats `d1` aur `d2`, anu aur dev ke groups

Anu `d1 d2` maangti hai, Dev `d2 d1`. Maange hue kram mein Anu `d1` lock karti hai, Dev `d2`, aur ab dono hamesha intezaar karte hain. Naam ke kram mein dono `d1` se shuru karte hain. Dev wahan khaali haath rukta hai, Anu ko dono seats milti hain, aur phir Dev ko `taken` milta hai.

**Kyun ye example?** Do seats aur do groups sabse chhota ghera hain.

### Brute force

`book` ke charon taraf ek lock lagao. Ghera ban hi nahi sakta, par ek slow payment poora hall rok deta hai.

### Optimal

Naam se seat wala `map` double naam hatata hai aur baaki ko sort karta hai. Har seat ka ek `unique_lock` usi kram mein vector mein jaata hai. Phir dekhna, payment aur likhna. Vector bahar jaane ke har raaste par saare lock kholta hai, tab bhi jab cashier throw kare.

```text
  group 1 --+
  group 2 --+--> GroupDesk --------------> «interface» Cashier
  group 3 --+    book(person, wanted)        take(person, seats)
                     |
                     | 1..*
                     v
               «interface» Seat (one lock each)
                 name, lock, try_lock, unlock
                 holder, give
```

## Code likho

Ek `GroupDesk` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k log s) for k seats hai aur extra space O(k) hai.

Aam galti: `lock()` aur `unlock()` haath se call karna. Har `return` ko apna unlock chahiye, aur exception un sabko chhod kar nikal jaata hai.

**Bahut locks ko ek kram chahiye, aur har lock ko ek maalik jo use khole.**
