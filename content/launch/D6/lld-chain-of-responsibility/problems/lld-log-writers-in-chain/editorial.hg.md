## Samasya

**Log line ko aisi chain se guzarne do jisme har handler use likh sakta hai aur kuch use rok sakte hain.**

```text
Input                          Output
7                              2
area card pay 3 mail go        1
area rest all 1 file go        pay-card: no reply
chain card rest                pay-card: no reply | pay: slow
log card 4 pay-card no reply
log card 2 pay slow
page mail
page file
```

`card` error accept karta hai, kyunki `pay-card` `pay` ka hissa hai aur 4 kam se kam 3 hai. `rest` bhi accept karta hai, isliye 2 return hota hai. Info wali line sirf `rest` likhta hai.

## Samasya samjho

- Line accept na karna aur line rokna ek baat nahi hai.
- Handler sirf wahi line rokta hai jo usne khud likhi hai.
- Level program chalte hue badal sakta hai, isliye wo har line par padha jaata hai.

> **Note:** Jis chain mein ek hi insaan ko tay karna hota hai usse ye alag hai: yahan ek hi line par kai handlers kaam kar sakte hain.

## Hal tak pahuncho

### Example 1: hostel ke notice

Warden ka board paani ke level 2 se upar ke sab notice leta hai aur rok deta hai. Gate ka board har line leta hai. Level 3 ka paani wala notice warden ke paas ruk jaata hai. Level 1 ka paani wala notice warden ka nahi hai, isliye gate tak pahunchta hai.

**Kyun ye example?** Ek hi area ke do alag raaste bante hain, kyunki rokna accept karne par tika hai.

### Brute force

Har handler class ko apna poora `log` method do. Har copy ko likhna, rokna, aage badhana aur ginna padega. Program ke `EveryNth` ko bhi ye sab dohrana padta, aur ek bhooli hui call uske peeche ki chain chupchaap kaat deti hai.

### Optimal

Chain par chalna `LogHandler.log` mein rakho: `accepts` ek baar poocho aur jawab rakho, likho, phir roko ya aage badho, aur numbers jodo. Subclasses sirf `accepts`, `write` aur shayad `stops` bharti hain. `setNext` se `next` return karne par poori chain ek expression mein likhi jaati hai, usi kram mein jisme lines guzarti hain.

```text
            LogHandler ----------+
      setNext, log               | next, 0..1
      accepts, write, stops <----+
           ^          ^
           |          |
      AreaLogger   EveryNth (the program's)
       setLevel       |
           |          |
           +--> Page <+
              add, lines
```

## Code likho

Ek `LogHandler, AreaLogger` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(h) for a line that passes h handlers hai aur extra space O(h) hai.

Aam galti: Rokne ke waqt `accepts` dobara poochhna. Jo logger sirf milaata hai uske liye theek lagta hai, par ginne wala handler ek line par do baar aage badh jaata hai.

**Chain par chalna base class mein ek baar likho, aur subclasses ko sirf apni baat kehne do.**
