## Samasya

**Darwaze ke abhi ke state ko tay karne do ki har action kya karega.**

```text
Input              Output
8                  yes
door gate closed   no
lock gate          yes
open gate          yes
unlock gate        no
open gate          yes
lock gate          closed
close gate
state gate
```

Gate locked hota hai, khulne se mana karta hai, phir unlock hokar khulta hai. Khula hone par lock mana hai. Band karne ke baad state closed hai.

## Samasya samjho

- State ki class sirf allowed actions likhti hai; di hui class baaki sab mana karti hai.
- Action ka jawab agla state object hai, isliye `Door` ko niyamon ki table nahi chahiye.
- Ek action ke liye `Door` state ko theek ek baar call karta hai, kyunki state gin raha ho sakta hai.

> **Note:** Isi ko state pattern kehte hain: object ek state rakhta hai aur har call use de deta hai.

## Hal tak pahuncho

### Example 1: raat ko hostel ke kamre ka darwaza

Darwaza closed hai. `lock()` `ClosedState` se poochta hai, jo `LockedState` deta hai, aur darwaza true return karta hai. Ab `open()` `LockedState` se poochta hai, jisme khulne ki koi baat nahi, isliye darwaza locked rehta hai aur false return karta hai.

**Kyun ye example?** Ek hi method ne do alag nateeje diye, aur `Door` ki kisi line ne state ko shabd se nahi milaya.

### Brute force

Darwaze mein `closed` jaisa shabd rakho aur chaaron actions mein `if` se dekho. Teen states tak chal jaata hai. Program ke jammed darwaze ke liye koi branch nahi, aur chaaron methods phir kholne padte hain.

### Optimal

Har state ko `DoorState` ke aakaar ki apni class do. `Door` ek object rakhta hai, call aage bhejta hai, aur jo wapas aaye use le leta hai jab tak wo khaali na ho. Naya state matlab nayi class, aur `Door` kabhi nahi badalta.

```text
  Door ------------------> DoorState
  open, close          1   name, open, close
  lock, unlock             lock, unlock
  state                      ^
                             |
       +----------+----------+-----------+
       |          |          |           |
  OpenState ClosedState LockedState JammedState
                                  (the program's)
```

## Code likho

Ek `Door` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for an action hai aur extra space O(1) for a door hai.

Aam galti: Agla state chunne ke liye `Door` ke andar `name()` dekhna. Tab darwaza sirf tumhare likhe naam jaanta hai, aur jammed darwaza hamesha band rehta hai.

**Jab koi if pooche ki tum kis state mein ho, to jawab state ko dene do.**
