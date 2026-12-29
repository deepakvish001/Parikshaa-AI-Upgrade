## Samasya

**Aisa ghar likho jo apne kamre banata hai, unka jawab deta hai aur unhe khatam karta hai.**

```text
Input               Output
8                   yes
add a kitchen 3 4   yes
add a hall 5 6      no
add a hall 2 2      42
area a              30
enter a hall        standing
look                yes
remove a hall       gone
look
```

Kitchen 12 ka hai aur hall 30 ka, isliye ghar 42 ka hai. Mehmaan ka hall ghar ka apna object hai, isliye `remove` ke baad mehmaan use gone dekhta hai.

## Samasya samjho

- Ghar ko koi bana banaya kamra nahi deta. Use ek naam aur do number milte hain aur wo constructor khud call karta hai.
- `room(name)` asli kamra deta hai, isliye bahar se chauda kiya kamra `area()` mein ginna chahiye.
- Do gharon mein `hall` ho sakta hai. Wo do alag kamre hain.

> **Note:** Isi ko composition kehte hain: hisse ek hi poore ke hote hain aur utna hi jeete hain jitna wo.

## Hal tak pahuncho

### Example 1: ek kamre ki jhopdi

Ghar `b` ko 2 by 3 ka store milta hai aur area 6 hai. Mehmaan usme jaata hai. Ghar gir jaata hai, aur mehmaan `gone` dekhta hai. 1 by 1 ka naya store area 1 deta hai, aur mehmaan ab bhi `gone` dekhta hai.

**Kyun ye example?** Naam wahi hai, par doosra store ek alag object hai.

### Brute force

Saare gharon ke kamre ek hi list mein rakho, har ek ke saath ghar ka naam. Chal sakta hai, par har method ko chhaantna padta hai, aur ek bhooli hui jaanch do gharon ko mila deti hai.

### Optimal

Har ghar ko apni private list do. Kamra sirf `addRoom` mein banta hai. Kamra sirf `removeRoom` aur `pullDown` mein khatam hota hai, aur dono bhoolne se pehle kamre par `pullDown()` call karte hain. `area()` har baar kamron se poochta hai.

```text
   House  <*>--------------------> Room
   addRoom, room       0..*        area, widen
   area, removeRoom                pullDown, isStanding
   pullDown                          ^
                                     |  only looks
   makes and ends its rooms       Visitor (the program's)
```

## Code likho

Ek `House` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r) for a command hai aur extra space O(r) hai.

Aam galti: Sirf list khaali karna. Ghar sahi dikhta hai, par jo kamra koi pakde hai wo bolta hai ki main khada hoon.

**Jo hisse banata hai, wahi unhe khatam bhi karta hai.**
