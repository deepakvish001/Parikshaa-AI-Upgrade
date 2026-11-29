Kaveri Hostel ke ladke poore semester ek mobile game league chalate hain. Sab barabar matches nahi khelte: kuch har raat khelte hain, kuch sirf Sunday ko. Hostel warden Mr. Rao har player ka ek record rakhte hain: player ka **naam** aur us player ke saare matches ke **scores** ki list.

Tumhe `n` players milte hain. Har player ek record hai: ek naam aur `k` scores, jahan `k` har player ke liye alag ho sakta hai.

**Sabse achhe average score wale player ka naam print karo, aur wo average decimal point ke baad theek 2 digits ke saath.**

- Ek player ka average = scores ka sum, `k` se bhaag.
- Do averages jo **fraction ki tarah barabar** hon, tie hain (jaise `161 / 2` aur `322 / 4` dono `80.5` hain). Sabse achhe average par tie ho, to jo player input me **pehle** aata hai use print karo.
- Print hone wale average ko 2 digits tak **round half up** karo: `0.125` se `0.13`, `2 / 3` se `0.67`, `80.5` se `80.50`.
- Ek total `10^11` tak ja sakta hai, isliye C++ me `long long` aur Java me `long` use karo. Exact tulna aur rounding dono sirf poore numbers se ho sakte hain.

Har player ko ek record ki tarah rakho: C++ me `struct Player` jisme `string name` aur `vector<int> scores`, Java me `static class Player` jisme `String name` aur `int[] scores`. Phir teen functions likho:

- `totalOf(p)` player `p` ke scores ka sum lautata hai.
- `bestPlayer(players)` sabse achhe average wale player ka **index** lautata hai.
- `avgHundredths(p)` `p` ka average 100 se guna karke, round half up karke ek poora number lautata hai. Average `0.125` ke liye ye `13` lautata hai.

Starter code input ko list me pehle se padh leta hai, aur tumhare lautaye numbers se naam aur average print karta hai.
