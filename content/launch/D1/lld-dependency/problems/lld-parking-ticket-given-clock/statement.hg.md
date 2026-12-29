**`ParkingTicket` class likho**, jo bahar se diye gaye clock se parking ki fee nikalti hai.

`Clock` interface diya hua hai. Uska method `now()` time ko poore minutes mein deta hai. Time kabhi peeche nahi jaata.

`ParkingTicket(clock)` gaadi ke andar aate waqt banta hai: gaadi ka time `clock.now()` se shuru hota hai. Uske baad jab bhi time chahiye, ticket isi clock se poochta hai.

**Rukne ka daam**, `m` minutes ke liye: poore `15` minutes tak `0` hai. Usse zyada par `1440` minutes ke har poore din ka `150` lagta hai. Baaki minutes ka har shuru hue ghante par `20` lagta hai, par `150` se zyada kabhi nahi.

- `fee()` batata hai abhi kitna dena hai: andar aane se ab tak rukne ka daam, minus jo pehle de chuke. Par agar payment ho chuka hai aur aakhri payment ko zyada se zyada `10` minutes hue hain, to ye `0` hai.
- `pay()` wahi number deta hai jo `fee()` deta, aur use abhi paid likh leta hai. Agar wo number `0` hai to kuch nahi badalta: ye payment nahi hai, aur `10` minutes dobara shuru nahi hote.
- `leave()` tab `true` deta hai jab `fee()` `0` ho, aur gaadi bahar chali jaati hai. Warna `false` deta hai aur kuch nahi badalta. Gaadi bahar jaane ke baad `fee()` aur `pay()` hamesha `0` dete hain aur `leave()` hamesha `false`.

Program ke paas do clocks hain, `gate` aur `tower`, jo alag time dikhate hain, aur wo unhe haath se chalata hai. Dono clocks ke tickets ek saath use hote hain.
