## Samasya

**Service mein sirf bhejne ka niyam rakho, aur time, sender aur store bahar se lo.**

```text
Input                  Output
7                      1
remind ravi 5 tea      2
remind meena 10 fees   ravi tea ok
wait 5                 1
tick                   0
tick                   yes
cancel 2               no
cancel 1
```

Chai wala reminder 5 par due hai aur pahunch jaata hai. Doosre tick mein kuch nahi, reminder 2 cancel ho sakta hai, aur reminder 1 ja chuka hai.

## Samasya samjho

- Clock se `remind` mein aur `tick` mein ek baar poochte hain. Uska jawab kabhi field mein nahi rakhte.
- List store ki hai, isliye nayi service ko sab waiting reminders dikhte hain.
- `send` mana kar sakta hai. Reminder store se niklega ya nahi, ye uska jawab hi tay karta hai.

> **Note:** Ab program time set kar sakta hai aur phone band kar sakta hai. Isi wajah se cheezein bahar se dene par class test karna aasaan hota hai.

## Hal tak pahuncho

### Example 1: hostel warden ke subah ke calls

Do reminders, id 1 due 8 par aur id 2 due 6 par. Minute 9 par tick pehle 2 bhejta hai, phir 1. 1 ka phone band hai, isliye wo rehta hai aur tick 1 deta hai. Agla tick sirf 1 ki koshish karta hai.

**Kyun ye example?** Isme kram bhi dikhta hai aur ye bhi ki fail hue ka kya hota hai.

### Brute force

Minute aur list service ke andar rakho. Shaant din par chal jaata hai. Restart par sab kho jaata hai, aur koi test agli subah tak kood nahi sakta.

### Optimal

Teen interfaces ke liye teen fields. `tick` ek baar `now` leta hai, due wale chunta hai, due aur id se sort karta hai, bhejta hai, aur sirf pahunche hue ko hatata hai. Phone ya table ki koi baat class mein nahi bachti.

```text
                     ReminderService
                  remind, cancel, tick
                 /         |          \
                v          v           v
      «interface»     «interface»    «interface»
         Clock           Sender      ReminderStore
         now()         send(...)     add, waiting, remove
           ^               ^               ^
           |               |               |
      HandClock          Phones        ListStore
                (all three the program's)
```

## Code likho

Ek `ReminderService` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r log r) for a tick hai aur extra space O(r) hai.

Aam galti: `clock.now()` constructor mein padhna, ya loop ke andar baar baar. Pehla time ko jamaa deta hai, doosra ek hi tick mein do waqt mila deta hai.

**Time bhi bahar ki cheez hai, use bhi bahar se do.**
