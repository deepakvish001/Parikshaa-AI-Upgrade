## Samasya

**Event ko uske change ke save se baandho, aur dobara delivery ko be-asar bana do.**

```text
Input         Output
8             ok
begin         ok
set stock 9   ok
note sold     ok
save          9
get stock     try 1 sold
deliver       got sold
deliver       1
waiting       0
              -
```

Ek save se value 9 aur event 1 ek hi pal mein bante hain; pehla `deliver` outbox khaali kar deta hai.

## Samasya samjho

- Ek change ki values aur events ki kismat ek hai: dono maane jaate hain ya koi nahi.
- Sender ka `false` "nahi" nahi hai, wo "mujhe pata nahi" hai.
- Number save par milta hai, isliye event ki har copy par wahi number hota hai.

> **Note:** Store "kam se kam ek baar" ka vaada karta hai, inbox use "ek hi baar handle" bana deta hai.

## Hal tak pahuncho

### Example 1: kitchen jo paid orders sunta hai

Event 1 aur 2 ruke hain, aur line har jawab kho deti hai. Pehla `deliver` 1 bhejta hai; kitchen khaana banata hai. Line theek hone par 1 aur 2 jaate hain. Kitchen 1 ko jaanta hai aur sirf 2 banata hai.

**Kyun ye example?** Wahi event do baar pahunchta hai, phir bhi har order ka ek hi khaana banta hai.

### Brute force

`note` ke andar hi bhej do to outbox nahi chahiye. Par tab cancel hua order kitchen mein pahunch chuka hota hai, aur line down ho to order save hai par event gaya.

### Optimal

Khula change ek object hai jo poora aage jaata hai ya poora girta hai, isliye aadha change ho hi nahi sakta. `deliver` pehla event dekhta hai aur `true` ke baad hi hataata hai; wahin rukne se kram bana rehta hai. `Inbox` numbers ke set se listener ki raksha karta hai, aur listener ko in sab ka kuch pata nahi.

```text
       Store                              «interface»
  begin, set, note        send(id, text)    Sender
  save, cancel, get     ---------------->     |
  deliver, waiting                            | the program's Line
    |          |                              v
 open change   outbox                       Inbox
 values,       1 paid                    receive(id, text)
 events        2 sent                    numbers seen
                                              |  only new ones
                                              v
                                    «interface» Listener
```

## Code likho

Ek `Store` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for each event and value, O(e) for a deliver hai aur extra space O(values + events + numbers seen) hai.

Aam galti: Jawab aane se pehle event hata dena. Achhi line par sab chalta hai, aur ek kharab shaam event ko hamesha ke liye kho deti hai.

**Event ko data ke saath save karo, pakka hone tak bhejo, aur receiver ko use ek hi baar ginne do.**
