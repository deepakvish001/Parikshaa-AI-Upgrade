## Samasya

**Train, kamre aur cabs ko ek trip ki tarah book karo, aur koi mana ho to peeche kuch mat chhodo.**

```text
Input          Output
5              train 101 for 5
stock 10 3 4   room 201 for 3
trip a 5       cab 301
trip a 3       cab 302
free           trip-1
trip a 6       train 102 for 3
               room no
               train 102 back
               no-room
               5 0 2
               train no
               no-train
```

Pehli trip ko sab milta hai. Doosri ko ticket milta hai par kamra nahi, isliye ticket wapas jaata hai. Teesri ko seats kam milti hain.

## Samasya samjho

- Teeno systems ek doosre ko nahi jaante, aur trip ko bhi nahi.
- Trip ka ek kadam kai cheezein le sakta hai: har cab apne aap mein ek booking hai.
- Wapas karna do jagah chahiye, mana hone ke baad aur `cancel` mein.

> **Note:** Aise wapasi ke kadmon ko compensation kehte hain: har system apna kaam kar chuka hai, isliye nayi call se use ulatna padta hai.

## Hal tak pahuncho

### Example 1: chhe log aur sirf ek cab

Train ticket 101 deti hai, hotel 3 kamron ki key 201, pehli cab 301 hai. Doosri mana hoti hai. List mein train, kamra, cab hain. Aakhir se: cab 301, room 201 aur train 101 wapas jaate hain.

**Kyun ye example?** Mana hona ek kadam ke beech mein hota hai, jahan poore kadam ki wapasi pehli cab ko kho deti hai.

### Brute force

Har call ke baad ek `if` likho, jisme pehle ka sab kuch wapas karne ki lines hon. Lines dohrati hain, cabs ko andar loop chahiye, aur `cancel` sab phir dohrata hai.

### Optimal

Har trip ko ek list do. Har safalta ke baad ek chhota function jodo jo theek wahi ticket, key ya cab wapas kare. Mana hone par list aakhir se chalti hai. Book hui trip use apne number ke neeche rakhti hai, aur `cancel` use nikaalkar chalata hai. Nikaalne se doosra cancel bhi kuch bigaad nahi sakta. Chautha system matlab ek aur call aur ek aur line.

```text
  desk a, desk b: TravelDesk          each has its own trips
        book(people), cancel(trip)
        |
        |   trips: number --> [ step back, step back, ... ]
        |                       first taken ... last taken
        +---------------+-----------------+
        v               v                 v
      Trains          Hotel             Cabs       (shared)
      book            reserve           send       takes
      cancel          release           callOff    gives back
```

## Code likho

Ek `TravelDesk` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(c) for a trip with c cabs hai aur extra space O(c) for each trip hai.

Aam galti: Wapasi tabhi likhna jab poora kadam ho jaaye. Tab mana hui cab se pehle bheji cabs kho jaati hain, aur kisi ko pata nahi chalta jab tak cabs khatam na hon.

**Cheez milte hi likh lo ki use wapas kaise karna hai.**
