## Samasya

**Neeche ki taraf merge karke har level ko uske size me rakho, aur delete hue room ko wapas mat aane do.**

```text
Input                                Output
7                                    0 3
2 2                                  2 3
flush 101=asha 102=bina 103=chitra   2 3
flush 102=- 205=dev                  1: 102=- 205=dev
flush 300=-                          2: 101=asha 102=bina 103=chitra
show                                 0 3
flush 101=esha                       1: empty
show                                 2: 101=esha 103=chitra 205=dev
```

`bina` level 2 par hai aur uska mark level 1 par. Jab tak wo alag levels par hain, mark ko rehna hai. Aakhri merge me dono milte hain, neeche kuch nahi hai, aur dono chale jaate hain.

## Samasya samjho

- Delete bhi baaki entries ki tarah likha jaata hai, kyunki neeche ke runs turant nahi badle jaate.
- Mark tabhi kachra hai jab uske paas chhupane ko kuch na bache.
- Run ke do ends keh sakte hain "yahan pakka nahi". Iska koi read nahi lagta.

> **Note:** Ye niyam aisa mark bhi rakh sakta hai jo kuch nahi chhupata, jaise sample 2 me 25 ka. Isme thodi jagah lagti hai, par ye kabhi galat nahi hota.

## Hal tak pahuncho

### Example 1: levels ke beech ek khaali jagah

Level 3 me rooms 1 se 4 hain, level 2 khaali hai. 2 ka mark level 2 me merge hota hai. Is merge ki dono taraf koi purana room 2 nahi jaanti, phir bhi mark ko jeena hai: level 3 me room 2 me `bina` hai.

**Kyun ye example?** Ye dikhata hai ki "merge ne koi purani entry nahi dekhi" kaafi nahi hai. Neeche ke saare levels ginti me hain.

### Brute force

Entries ki seedhi list level aur umar ke saath rakho, aur har merge par sort karo. Levels wahi bante hain, par ye saari entries baar baar padhta hai.

### Optimal

Ek method likho jo do sorted runs ko do ungliyon se merge kare; same room par nayi entry jaati hai aur purani chhodi jaati hai. Mark likhne se pehle wo target ke neeche ke saare levels ke ends se poochta hai. `flush` ise level 1 ke liye call karta hai, aur jab tak target zyada bada hai, uska run agle level ke liye nayi taraf ban jaata hai.

## Code likho

Ek `RoomLevels` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(entries of the two levels) per merge hai aur extra space O(entries) hai.

Aam galti: Jagah bachane ke liye har merge me marks phenk dena. Sab theek dikhta hai jab tak koi aisa room na pooche jiski purani entry do level neeche hai: jo student ja chuka tha wo phir wahan reh raha hai.

**Delete tabhi poora hota hai jab neeche koi purani copy ho hi na sake.**
