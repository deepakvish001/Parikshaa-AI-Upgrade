## Samasya

**Kaunsi class level ko simple data ki tarah set karne deti hai par use tanki se bahar nahi jaane deti?**

```text
Input      Output
200 4      50 150 25 1
set 50     200 0 100 2
pour 500   170 30 85 3
free 30    170 30 85 3
fake 7
```

50 litre 200 ka 25 percent hai. 500 daalne ka matlab 550 hai, jo kat kar 200 hota hai. `free = 30` ka matlab level 170, aur `percent` par likhna ignore hota hai.

## Samasya samjho

- `pour` `level += v` hai, jo getter se padhta aur setter se likhta hai.
- Jo set usi level par khatam ho wo `changes` mein nahi ginta.

> **Note:** tulna limits lagane ke baad karo, pehle nahi.

## Hal tak pahuncho

### Example 1: das litre ki tanki

`cap` 10 ke saath 4 set karo: level 4, free 6, percent 40, changes 1. `free` ko 1 karo: level 9, changes 2. 5 daalo: jod 14 kat kar 10, changes 3. 1 aur daalo: level 10 hi rehta hai, to changes 3 hi.

**Kyun ye example?** aakhri kadam aisa badlav maangta hai jise limit rok deti hai.

### Brute force

Teen fields rakho aur har method mein teeno update karo. Jaise hi koi ek field seedha likhe aur baaki do purane rahein, ye fail ho jaata hai.

### Optimal

Sirf level rakho, private field mein. `level` setter value ko range mein kaat-ta hai, alag ho to ginta hai, aur rakhta hai. `free` nikala jaata hai, aur uska setter `cap - v` ko `level` setter ko deta hai, to rules ek hi jagah hain. `percent` aur `changes` mein sirf getter hai, isliye un par likhne se yahan kuch nahi hota.

## Code likho

Ek `Tank` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: `percent` ek baar rakh kar refresh karna bhool jaana, ya wo sets ginna jinse kuch nahi badla.

**Ek hi sach rakho aur baaki sab usse nikalo.**
