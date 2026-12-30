**Lok sangeet ki raat ki ticket sale design karo: waiting room ke kitne doors, seat kitni der hold ho, aur kitne payment slots.** `plan(need)` likho. Wo `{"doors": d, "hold": h, "slots": k}` lautata hai. Agar ek bhi design aisa na ho jo saari zarooratein poori kare, to `None` lautao.

Minute 0 par `crowd` log waiting room me hain aur saari `seats` seats khaali hain. Sale minute `0` se `by - 1` tak chalti hai. Har minute `m` me chaar kadam hain, isi kram me:

1. **Hold khatam.** Jo log minute `m - h` par andar aaye the aur ab tak pay nahi kiya, unki seat jaati hai aur wo hamesha ke liye chale jaate hain, payment line se bhi. Ye seats phir se khaali hain. Unme se jo quitter nahi hain wo `late` gine jaate hain.
2. **Doors.** `d * per_door` log andar aate hain. Waiting room me itne log na bache hon, ya itni seats khaali na hon, to utne hi aate hain jitne in dono me se kam hon. Har ek 1 seat hold karta hai. Andar aane walon ko poori sale me 1, 2, 3, … number milte hain; jiska number `quit_every` ka multiple hai wo **quitter** hai: wo kabhi pay nahi karta, aur uski seat tab tak hold rehti hai jab tak kadam 1 use khaali na kare.
3. **Form.** Baaki log jo minute `m - form_min` par andar aaye the aur jinki seat ab bhi hold hai, form bhar chuke hain. Wo payment line ke end me lagte hain.
4. **Payment.** Line ke pehle `k * per_slot` log pay karte hain (kam hon to saare); unki seats bik gayi. Bank minute `a` se `a + b - 1` tak band hai, jahan `down` yaani `[a, b]`: tab koi pay nahi karta, aur line intezaar karti hai.

Yaani `h` agar `form_min` se zyada na ho to koi kabhi pay nahi karta. Design tab tikta hai jab ye teeno sach hon:

- `sold`: end me kam se kam `goal` seats bik chuki hon;
- `late`: poori sale me zyada se zyada `late_max` log `late` hon; end me jiski seat hold par hai wo nahi;
- `cost`: `d * door_price + k * slot_price` zyada se zyada `budget` ho.

Ranges: `doors` 1 se 40, `hold` 1 se 20, `slots` 1 se 40, poore number. **Jo bhi design tikta hai wo sahi hai.** Tum apne function ke neeche wale `simulate(need, design)` aur `report(need, design)` call kar sakte ho.

**Java, C++ aur JavaScript me.**

- Java aur C++: `need` ek object hai jisme wahi naam hain, jaise `need.form_min`. `down` Java me do numbers ka array hai, C++ me ek `pair`. `Design` lautao, ya jab koi design na tike to `null` (Java) ya `nullopt` (C++).
- JavaScript: `need` ek object hai. `{ doors, hold, slots }` ya `null` lautao.
- Java me `simulate` aur `report` `Simulator` ke andar hain.
