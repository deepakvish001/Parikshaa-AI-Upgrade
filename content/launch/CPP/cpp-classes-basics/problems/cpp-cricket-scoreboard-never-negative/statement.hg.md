Gali cricket match mein umpire kabhi runs jodta hai aur kabhi correction mein runs wapas leta hai. Team ka total **kabhi zero se neeche nahi jaana chahiye**.

**Class `Scoreboard` likho.** Naya scoreboard `0` runs dikhata hai. Usme hai:

- `bool change(int delta)`: total mein `delta` jodta hai. Agar total negative ho jaata, to change refuse hota hai: kuch nahi judta aur `false` return hota hai. Warna `true` return hota hai.
- `int runs() const`: abhi ka total.
- `int refused() const`: is scoreboard ne kitne changes refuse kiye.

Numbers ko `private` rakho, taaki sirf ye methods unhe chhoo sakein. Class ke aas paas ka program likha hua hai. Wo **do** scoreboards banata hai, har team ka ek, aur har change kisi ek ko bhejta hai.
