Ek cricket club kai tarah ki lists rakhta hai: run scores, players ke naam aur innings cards. Har list ke liye coach ko **runner-up** chahiye: sabse best item jo largest se strictly chhota ho.

**Generic method `runnerUp` likho:**

`static <T extends Comparable<? super T>> T runnerUp(List<T> items)`

"Chhota" aur "bada" wahi hai jo `compareTo` bole. Agar kai items runner-up ke barabar hon, to list mein jo **pehle** aata hai wo return karo. Agar largest se chhota koi item hi nahi hai, to `null` return karo.

Program do classes deta hai. `Innings implements Comparable<Innings>` zyada runs ko upar rank karta hai, aur runs barabar hon to kam balls ko upar. `TailInnings extends Innings` neeche ke batter ki innings hai. Program tumhara method `Integer`, `String`, `Innings` aur `TailInnings` ki lists ke saath call karta hai, isliye use chaaron ke liye compile hona chahiye.
