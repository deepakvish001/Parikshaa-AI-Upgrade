## Samasya

**Payment fail hua ye kaise batayein, caller ko zaroori jaankari ke saath, aur kuch kharch kiye bina?**

```text
Input          Output
4              balance 100
1 100          short 20 at 3 balance 100
2 3 30 50 40   balance 0
2 2 60 40      refused
1 0
```

Wallet mein 100 hain. Tray 30, 50, 40 ka total 120 hai, isliye 20 kam hain; running totals 30, 80 aur 120 hain, aur teesra 100 paar karta hai. Balance 100 hi rehta hai.

## Samasya samjho

- Exception ek fail hui tray ke do numbers le jaata hai.
- Fail hui tray balance ko waisa hi chhodti hai.
- Balance ke barabar total allowed hai.

> **Note:** `getShort` poori tray ke baare mein hai, jabki `getFirstItem` batata hai paisa kahan khatam hua.

## Hal tak pahuncho

### Example 1: teesri plate

Balance 25 hai aur tray 10, 10, 10, 10 hai. Running totals 10, 20, 30 aur 40 hain. Teesra pehli baar 25 se upar jaata hai, isliye first item 3 hai. Poori tray 40 ki hai, isliye 15 kam hain. Method throw karta hai, aur balance ab bhi 25 hai.

**Kyun ye example?** dono numbers list mein alag alag jagah se aate hain.

### Brute force

Ek loop mein tray jodo, phir dobara loop chala kar pehla item dhoondho jo fit nahi hota. Sahi hai, bas thoda kaam dohraata hai.

### Optimal

`ShortBalanceException` se `Exception` extend karwao, taaki wo checked ho aur har caller ko handle karna pade. Use do `final` fields do, jo constructor mein set hon. `payAll` mein prices ko `long` mein jodo aur pehli position yaad rakho jahan sum balance paar kare. Loop ke baad total zyaada ho to throw karo, warna ek baar ghatao. Galat `add` programming mistake hai, isliye uske liye unchecked `IllegalArgumentException` hai.

## Code likho

Ek `ShortBalanceException` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total items) hai aur extra space O(1) hai.

Aam galti: item by item ghatana, jisse aadhi paid tray bachti hai; total `int` mein rakhna; ya loop ke andar throw karna, jisse kami chhoti batayi jaati hai.

**Pehle faisla karo, balance ek hi baar badlo, aur facts apne exception ko do.**
