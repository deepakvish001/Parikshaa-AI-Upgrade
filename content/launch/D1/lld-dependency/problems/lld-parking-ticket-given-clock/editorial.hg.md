## Samasya

**Kisi bhi time par parking fee nikalo, sirf us clock se jo bahar se diya gaya.**

```text
Input          Output
8              40
enter gate     no
tick gate 70   40
fee 1          yes
leave 1        0
pay 1
tick gate 10
leave 1
fee 1
```

70 minutes baad do ghante shuru ho chuke hain, isliye 40 dena hai aur gaadi nahi ja sakti. Wo 40 deti hai. Theek 10 minutes baad bhi exit khula hai, aur uske baad fee 0 hai.

## Samasya samjho

- Ticket sirf `Clock` par depend karta hai, ek chhota sa method. Wo kabhi nahi kehta ki time kahan se aata hai.
- Jo time ke saath badalta hai use store nahi karte. Sirf ghatnayein store hoti hain: aana, payment, jaana.
- `pay` aur `fee` ka jawab ek hona chahiye, isliye dono wahi private method use karte hain.

> **Note:** Test ek line mein ek din aage ja sakta hai. Asli clock ke saath doosra din koi kabhi test nahi karta.

## Hal tak pahuncho

### Example 1: bazaar ki parking jiske gate par clock laga hai

Gaadi 100 par aati hai. 130 par driver 20 deta hai. 145 par 10 minutes nikal chuke hain, par 45 minutes ka daam ab bhi 20 hai, isliye kuch baaki nahi. 165 par rukna 65 minutes ka hai, daam 40 hai, aur 20 aur dena hai.

**Kyun ye example?** Isse dikhta hai ki daam aane ke time se ginta hai, aur diya hua paisa usme se kam hota hai.

### Brute force

`fee` ke andar computer ka time padho. Class utni hi lambi hai, par jawab is par depend karta hai ki test kab chala, aur teen din ka test teen din leta hai.

### Optimal

Clock ko constructor mein rakh lo aur har call mein ek baar padho. `due(now)` bahar gayi ya abhi payment ki hui gaadi ke liye 0 deta hai, warna daam minus diya hua paisa. Daam ka niyam apna alag method hai, bina clock ke.

```text
   ParkingTicket ----------------> «interface»
   entered, paid,                    Clock
   paidAt, out                       now()
   fee, pay, leave                     ^
     - due(now)                        |
     - price(minutes)            HandClock (the program's)
                                 gate, tower
```

## Code likho

Ek `ParkingTicket` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a call hai aur extra space O(1) for a ticket hai.

Aam galti: Clock ko sirf constructor mein padhna, ya poori class ke liye ek hi clock rakhna. Tab doosra ticket pehle ko bigaad deta hai.

**Time bhi class ki ek zaroorat hai, isliye use bhi baaki sab ki tarah bahar se do.**
