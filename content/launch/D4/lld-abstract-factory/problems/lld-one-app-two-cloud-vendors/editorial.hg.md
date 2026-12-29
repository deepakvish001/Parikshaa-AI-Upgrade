## Samasya

**Store, queue aur mail ko ek factory ke peeche rakhkar ek hi app kisi bhi vendor par chalao.**

```text
Input               Output
9                   shop-bill-files shop-bill-jobs shop-bill-mail
cloud nimbus shop   ok
app bill            refused
names               ok
place asha 40       shop-bill-mail>asha
place ravi 101      140
place ravi 100      shop-bill-mail>ravi
work
used
work
```

Nimbus 40 aur 100 rakhta hai aur 101 mana karta hai. Queue pehle `asha` deti hai, aur mail apna naam aage lagata hai.

## Samasya samjho

- Table ki har row ek product ya factory ka niyam hai, app ka nahi.
- Ek cloud ke store, queue aur mail diye gaye naamon ka ek hi set share karte hain. Wo factory ki state hai.
- Ending ke liye base phir kaata jaata hai, isliye `-2` hamesha bachta hai.

> **Note:** Factory sirf constructors call karne se zyada kar sakti hai. Yahan wo har product ko aisa naam bhi deti hai jo vendor ko manzoor ho.

## Hal tak pahuncho

### Example 1: ek hi queue ka naam do baar maanga gaya

Stratus par app `z` `a-jobs` maangta hai aur use `a_jobs_z` milta hai. Doosri baar wo liya hua milta hai aur `a_jobs_z_2` milta hai, 10 characters, isliye kuch nahi katta.

**Kyun ye example?** Isse bina kaate ending dikhti hai. Sample 2 mein dono hote hain.

### Brute force

`OrderApp` mein vendor ka shabd rakho aur naam, limit, kram aur mail ke liye `if` likho. Do vendors aur 5 niyam matlab ek class mein 10 branches, aur app ke har test ko ek vendor chahiye.

### Optimal

`Names` likho jisme separator, sabse lambi length aur ek set ho. Har cloud ke paas ek hota hai aur wo use teeno methods mein istemal karta hai. Products limits, kram aur mail ka roop rakhte hain. `OrderApp` constructor mein factory se teen baar maangta hai aur phir sirf interfaces call karta hai. Program ka apna cloud turant chal jaata hai.

```text
  OrderApp ----------> «interface» Cloud
  place, work           makeStore, makeQueue, makeMail
  names, used              ^            ^           ^
     |                     |            |           |
     |               NimbusCloud  StratusCloud   the program's cloud
     | 1 each              |            |
     |                     +--> Names <-+   one for each cloud object
     v                          separator, longest, given
  «interface» Store   LimitPerFile, LimitInAll
  «interface» Queue   OldestFirst, NewestFirst
  «interface» Mail    NimbusMail, StratusMail
```

## Code likho

Ek `OrderApp` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for each call of the app, O(m) tries for a name when m are given hai aur extra space O(n) for n kept texts and names hai.

Aam galti: App mein size check karna ya naam kaatna, kyunki ek vendor ko chahiye. Agle vendor ki limit alag hai, aur wahan app galat hai.

**Har vendor ke niyam uski apni family mein rakho, aur app ko sirf interfaces se baat karne do.**
