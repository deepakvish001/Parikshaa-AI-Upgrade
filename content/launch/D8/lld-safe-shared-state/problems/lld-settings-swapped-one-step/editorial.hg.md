## Samasya

**Threads ko bina wait kiye poori settings padhne do jab doosre unhe badal rahe hon.**

```text
Input        Output
6            5
get rate     2
set tax 18   1 -1
held tax     2 5
hold         -1
held rate
get seats
```

Rakhi hui settings version 1 hain aur unhe tax ka kabhi pata nahi chalta. `hold` ke baad rakhi hui version 2 hain, jisme rate ab bhi 5 hai.

## Samasya samjho

- `Settings` object constructor khatam hote hi poora ho jaata hai. Uske baad koi bhi use bina lock padh sakta hai.
- Box mein sirf ek cheez badalti hai: kaunsa `Settings` object abhi ka hai.
- Update unhi settings par tika hai jo usne padhi, isliye use pata chalna chahiye jab wo abhi ki na rahein.

> **Note:** Immutable ka matlab sirf `final` nahi: andar ka map kisi aur ke haath mein nahi hona chahiye.

## Hal tak pahuncho

### Example 1: do clerk ek hi kiraya badhate hain

Version 3 mein kiraya 20 hai. Clerk A aur B dono use padhte hain. A 21 ko version 4 banakar rakhta hai. B apna 21 version 3 ki jagah rakhna chahta hai, par ab wahan version 4 hai. Isliye B phir padhta hai, 21 dekhta hai aur version 5 mein 22 banata hai.

**Kyun ye example?** Isse dikhta hai ki swap ko kaise pata chalta hai ki koi aur pehle pahunch gaya.

### Brute force

Ek map rakho aur har read aur har update par lock lo. Kuch kabhi mix nahi hota, par ek slow edit chalte waqt hazaron readers khade rehte hain.

### Optimal

Kaam do classes mein baanto. `Settings` apni values ki copy ek baar leti hai aur kabhi nahi badalti. `SettingsBox` ek `AtomicReference` rakhta hai. Read matlab use ek baar dekhna. Update poora naya object banata hai aur `compareAndSet(now, next)` call karta hai, jo tabhi badalta hai jab `now` ab bhi wahan ho, warna phir se shuru. Is shape mein aadha hua change ho hi nahi sakta: aisa koi pal nahi jab nayi values ka sirf ek hissa jagah par ho. Sirf `update` par lock lena bhi sahi hai.

```text
  SettingsBox                       Settings (never changes)
  place: one reference -----------> version
  current()                         own copy of the values
  update(edit) --+                  get(key), asMap()
                 |
                 +--> «interface» Edit
                      next(now) -> map of all new values
```

## Code likho

Ek `SettingsBox` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m) for an update, O(1) for a read hai aur extra space O(m) hai.

Aam galti: Reference ko `volatile` banakar ruk jaana. Readers theek hain, par ek hi version se shuru hue do updates ek doosre par likh dete hain, aur ek kho jaata hai.

**Jo doosre padh rahe hain use mat badlo; agla banao aur swap kar do.**
