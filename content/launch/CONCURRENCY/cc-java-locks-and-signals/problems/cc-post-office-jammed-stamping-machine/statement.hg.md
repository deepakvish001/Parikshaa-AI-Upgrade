Post office mein ek machine parcels par ticket number chhaapti hai. `L` se bhaari parcel par machine atak jaati hai.

**Class `Counter` likho**, `Counter(ReentrantLock lock, Machine machine)` ke saath. Tickets `1` se shuru hote hain.

- `void send(int w)` `lock` lock karta hai, agle ticket ke saath `machine.stamp(ticket, w)` call karta hai aur unlock karta hai. Machine atakne par `stamp` exception phenkta hai. Exception caller tak pahunchna chahiye, ticket unused rehta hai, aur lock phir free hona chahiye.
- `void sendBag(int[] w)` ek bag ke parcels order mein bhejta hai, har ek ke liye **`send` call karke**. Poore bag tak wo lock pakde rakhta hai, taaki beech mein kisi aur parcel ko ticket na mile. Jam bag ko rok deta hai: exception caller tak pahunchta hai.

Class ke aas paas ka program likha hua hai. Wo fair lock use karta hai. Kabhi kabhi jab request ka pehla parcel machine ke andar hota hai, tab doosre thread se ek rival parcel aa jaata hai. Machine har ticket likhti hai aur ye bhi ki us waqt lock kitni baar pakda hua hai.
