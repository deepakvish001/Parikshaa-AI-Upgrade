## Samasya

**Ek hi jagah par word ko sahi kism ke ticket mein badlo, aur jin words ka matlab nahi unhe mana karo.**

```text
Input               Output
7                   sold
buy asha ordinary   sold
buy ravi express    30
ride asha 10        50
ride ravi 10
ride asha 5
fare asha
fare ravi
```

Asha ke ordinary ticket par 15 km hain, yaani 30 rupaye. Ravi ke express ticket par 10 km ki ek ride hai: raaste ke 30 aur ride ke 20.

## Samasya samjho

- Program ko sirf `Ticket` dikhta hai. Wo ticket ki kisi class ka naam kabhi nahi likhta.
- Har ticket apni rides khud rakhta hai, isliye har khareedne wale ko apna object chahiye.
- Anjaan word ka bhi ek jawab hai: exception.

> **Note:** Jis class ka kaam object chunna aur banana ho, use factory kehte hain.

## Hal tak pahuncho

### Example 1: bus stand par do dost

Dono `express` lete hain. Pehla 4 km jaata hai aur 12 aur 20 deta hai, yaani 32. Doosra hila bhi nahi, uska 0 hai. Phir pehla `metro` maangta hai. Wo mana hota hai, aur fare 32 hi rehta hai.

**Kyun ye example?** Isme dono vaade dikhte hain, har call par naya object aur anjaan naam par koi andaza nahi.

### Brute force

Jahan bhi ticket chahiye wahan kismon ka `if` likho. Ek counter par chal jaata hai. Doosra counter aaya to wahi lines do jagah hain, aur ek din nayi kism sirf ek ko pata chalti hai.

### Optimal

Har ticket class apna fare ka niyam rakhti hai. Naam aur classes sirf `create` mein milte hain: wo word milata hai, constructor call karta hai aur object ko `Ticket` ki tarah return karta hai. Aakhri branch throw karti hai. Nayi kism matlab ek class aur yahan ek line, program waisa hi rehta hai.

```text
   program ----------> TicketFactory
      |                 create(kind)
      |                     | makes
      v                     v
   «interface» Ticket: ride(km), fare()
        ^            ^            ^
        |            |            |
  OrdinaryTicket ExpressTicket DayTicket
```

## Code likho

Ek `TicketFactory` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a call hai aur extra space O(1) a ticket hai.

Aam galti: Teeno ticket ek baar banakar wahi baar baar dena. Isse bachta kuch nahi, aur saare ordinary yaatri ek hi ticket par apni rides likhte hain.

**Naam ek hi jagah ko pata hon, aur wo jagah saaf mana kare.**
