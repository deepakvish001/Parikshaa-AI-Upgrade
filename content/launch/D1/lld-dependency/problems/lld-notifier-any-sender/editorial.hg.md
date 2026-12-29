## Samasya

**Order ke followers ko uska status kisi bhi sender se batao, aur jo nahi pahuncha use rakho.**

```text
Input              Output
7                  yes
follow o7 asha     yes
follow o7 bina     no
follow o7 asha     2
change o7 packed   0
change o7 packed   asha: o7 is packed, bina: o7 is packed
log                0
waiting
```

asha aur bina o7 ko follow karte hain aur dono sunte hain ki wo packed hai. Wahi status dobara koi khabar nahi, isliye fake ko call nahi jaati aur kuch wait nahi karta.

## Samasya samjho

- Kaun, kya aur kab, ye notifier tay karta hai. Sender ko sirf kaise pata hai.
- `send` ka jawab `true` ya `false` hai, aur delivery ke baare mein notifier ko bas itna hi pata chalta hai.
- Waiting message ek person aur ek taiyaar text hai, baad mein order dekhne ka vaada nahi.

> **Note:** Zaroori class interface par depend karti hai, aur detail bhi usi par. Yahi dependency inversion hai, SOLID ka D.

## Hal tak pahuncho

### Example 1: ek darzi jo customers ko unke kapdon ki khabar deta hai

Ravi aur Sita `coat` ko follow karte hain. Ravi off hai. Coat `cut` hua: ek message pahuncha, ek wait mein. Phir `sewn` hua: phir ek-ek. Ravi wapas aata hai aur retry pehle `coat is cut` aur phir `coat is sewn` bhejta hai, isliye 2 pahunche.

**Kyun ye example?** Ek hi person ke do messages dikhate hain ki har ek apna text aur apni jagah rakhta hai.

### Brute force

Class ke andar SMS client banao. Fail hone wale messages ka niyam test karne ke liye tumhe asli phone band karna padega.

### Optimal

Constructor mein ek `Sender` lo. `change` aur `retry` dono ek hi private method use karein jo messages ki list bhejta hai aur mana hue messages ko waiting list mein daalta hai. `retry` pehle purani list nikaal leta hai aur nayi shuru karta hai, isliye kram sahi rehta hai aur chalte waqt koi list nahi badalti.

```text
   OrderNotifier ----------------> «interface»
   followers, status, waiting       Sender
   follow, change                   send(to, text): boolean
   retry, waiting                     ^          ^
                                      |          |
                               FakeSender      (an SMS or mail
                               calls, off       sender, some day)
```

## Code likho

Ek `OrderNotifier` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(f) for a change hai aur extra space O(f + w) hai.

Aam galti: `send` ka jawab na dekhna. Jo sender hamesha chalta hai uske saath kisi ko pata hi nahi chalta.

**Kaam par depend karo, us par nahi jo kaam karta hai.**
