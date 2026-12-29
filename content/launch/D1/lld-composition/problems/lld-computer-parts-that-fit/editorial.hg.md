## Samasya

**Parts se computer banao, jisme har part ko sahi mana mile aur power ka jod sachcha ho.**

```text
Input                 Output
8                     socket
pc home am5 2 200     ok
cpu home ryz 90 lga   ok
cpu home zen 90 am5   ok
ram home m1 10        power
fan home f1 5         105
ram home m2 120       zen m1 f1
need home
names home
```

Pehle processor ka socket galat hai. Teen parts andar jaate hain aur unhe 105 chahiye. Doosri memory slot mein fit hai, par 200 ki supply mein nahi.

## Samasya samjho

- Niyam do tarah ke hain. "Mere liye slot hai kya" part ka hai, "sabke liye power hai kya" computer ka hai.
- `refusal` ko computer milta hai, isliye part usse `countOf` aur `slots()` pooch sakta hai.
- Fan andar jaane ke baad watts badalta hai. Pehle se rakha koi bhi jod tab purana hai.

> **Note:** Poore ki value hamesha uske hisson se nikalti hai.

## Hal tak pahuncho

### Example 1: dukaan ka chhota computer

Supply 80 hai. 50 ka processor andar jaata hai, phir 10 ka fan, aur need 60 hai. Fan 25 tak tez hota hai aur need 75 hai. 10 ki memory ko `power` milta hai.

**Kyun ye example?** Fan bahar se badla gaya, aur computer ka jawab phir bhi sahi hai.

### Brute force

Har niyam `add` mein daalo, har kind ka ek `if`. Tum do kinds jaante ho, isliye poora lagta hai. Program ke `Fan` ka wahan koi `if` nahi, aur wo bina processor wale computer mein chala jaata hai.

### Optimal

`add` ke teen kadam hain: naam, `part.refusal(this)`, power. `Processor` aur `Memory` apne niyam apni class mein rakhte hain. `powerNeed()` har baar parts par chalta hai aur `add` bhi wahi use karta hai, isliye jod ka sach ek hi hai.

```text
   Computer <*>------------------> «interface» Part
   add, remove          0..*       name, kind, watts
   countOf, powerNeed              refusal(computer)
   socket, slots, names              ^     ^     ^
                                     |     |     |
                             Processor  Memory  Fan
                                          (the program's)

   refusal asks the computer: socket(), slots(), countOf(kind)
```

## Code likho

Ek `Computer` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(p) for a command hai aur extra space O(p) hai.

Aam galti: Jod ko field mein rakhna, `add` par plus aur `remove` par minus. Tez hai, aur galat hai jaise hi koi part khud badalta hai.

**Har part ko apna jawab khud dene do, aur jod poore ko karne do.**
