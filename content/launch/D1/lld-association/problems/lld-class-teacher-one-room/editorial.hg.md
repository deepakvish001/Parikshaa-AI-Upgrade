## Samasya

**Partner badalte rahein, phir bhi one to one link ko sach rakho.**

```text
Input             Output
6                 yes
take anita 6a     anita
teacher 6a        no
assign 6a anita   yes
assign 6b bose    6b
room bose         -
room charu
```

`anita` `6a` leti hai, aur room uska naam batata hai. Wahi link room ki taraf se maango to naya nahi hai, isliye `no` aata hai.

## Samasya samjho

- Har taraf ek field hai, list nahi: partner ya null.
- `take` aur `assign` do taraf se dekha gaya ek hi kaam hai, nateeja bhi ek hona chahiye.
- Naya link do purane link khatam kar sakta hai: teacher ka aur room ka.

> **Note:** "Zyada se zyada ek" wala niyam classes mein hona chahiye. Agar pehle `leave()` call karna caller ka kaam ho, to koi na koi bhoolega.

## Hal tak pahuncho

### Example 1: hostel mein do scooter aur do parking jagah

Scooter X jagah 1 par hai, scooter Y jagah 2 par. X ko jagah 2 di jaati hai. Pehle X jagah 1 chhodta hai, jo ab khaali hai. Phir jagah 2 Y ko chhodti hai, jo ab kahin nahi hai. Phir X aur jagah 2 ek doosre ko likhte hain.

**Kyun ye example?** Iske baad chaaron sahi jawab dete hain, wo do bhi jinhe kisi ne call nahi kiya.

### Brute force

Sirf `room.teacher` rakho aur teacher ka room saare rooms mein dhoondho. Tab teacher ko poore school ki list chahiye, aur har sawaal par use poora dekhna padta hai.

### Optimal

`leave` aur `clear` aise likho ki dono sire azaad hon: pehle apni field khaali karo, phir partner ko batao. `take` dekhta hai ki wahi room to nahi, `leave` call karta hai, apni field likhta hai aur `assign` call karta hai, jo apni taraf se yahi karta hai. Checks calls ko rok dete hain.

```text
   Teacher  <-------------->  Room
   name()    0..1      0..1   name()
   room()                     teacher()
   take(room)                 assign(teacher)
   leave()                    clear()

   before:  A -- r1    B -- r2        A.take(r2)
   after:   A -- r2    B    r1
```

## Code likho

Ek `Teacher` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for every call hai aur extra space O(1) for each object hai.

Aam galti: Do nayi fields likhkar ruk jaana. Nayi jodi sahi dikhti hai, par purana room abhi bhi apne teacher ka naam leta hai aur purana teacher apne room ka.

**One to one link baandhne se pehle purane ko dono siron se kholo.**
