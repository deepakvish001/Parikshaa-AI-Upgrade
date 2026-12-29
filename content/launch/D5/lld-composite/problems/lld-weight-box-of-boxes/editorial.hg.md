## Samasya

**Dabbe se uska wazan nikalwao, andar kuch bhi ho aur kitna bhi gehra ho.**

```text
Input            Output
7                440
box big 100      340
box small 40
item book 300
put book small
put small big
weight big
weight small
```

Chhota dabba jawab deta hai 40 + 300 = 340. Bada dabba is jawab ko apne 100 mein jodta hai aur 440 milta hai.

## Samasya samjho

- `Packable` ek vaada hai: jiske paas `weight()` hai, wo pack ho sakta hai.
- Dabba khud bhi `Packable` hai, isliye doosre dabbe mein bina kisi khaas case ke aa jaata hai.
- Cheezein baad mein aa sakti hain ya bhaari ho sakti hain, isliye wazan poochhne par nikalta hai.

> **Note:** Ye Composite pattern hai: ek akeli cheez aur cheezon ka group ek hi sawaal ka jawab dete hain.

## Hal tak pahuncho

### Example 1: hostel ke liye parcel

50 gram ke dabbe mein 200 ka tiffin aur 30 ka doosra dabba hai. Wazan 280 hai. Ab doosre dabbe mein 10 ka pen jaata hai. Wo dabba 40 bolta hai, aur bahar wala 50 + 200 + 40 = 290.

**Kyun ye example?** Bahar wale dabbe ko pen ke baare mein kisi ne nahi bataya. Usne bas phir se poochha.

### Brute force

Items ki ek list aur dabbon ki doosri list rakho, dono ka apna loop. Do kism ke liye chalta hai. Bottle kisi list mein nahi aati, aur har nayi kism par `Box` phir kholna padta hai.

### Optimal

`Packable` ki ek hi list rakho. `weight()` dabbe ke apne grams se shuru hota hai aur har cheez ka jawab jodta hai. Andar wala dabba apne hisse ka yahi kaam karta hai, isliye gehrai apne aap sambhal jaati hai. `Box` mein kisi class ka naam nahi aata.

```text
       «interface»
        Packable <-----------+
        weight()             | 0..*
       ^    ^    ^           |
       |    |    |           |
    Item   Box  Bottle (the program's)
            |                |
            +-- put(thing) --+
```

## Code likho

Ek `Box` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) for a question hai aur extra space O(n) hai.

Aam galti: `put` ke andar hi wazan ko sum mein jod dena. Ye tabhi tak sahi hai jab tak baad mein kuch na badle. Baad mein bhara gaya andar ka dabba, ya paani wali bottle, us sum ko purana kar deti hai.

**Agar group apne hisson ki tarah jawab de, to group ke andar group ka koi extra kharcha nahi.**
