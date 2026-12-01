Pune ke ek engineering college ki computer lab me ek purana printer hai. Project deadline se pehle `n` print jobs ek line me intezaar karti hain. Jagah `0` wali job sabse aage hai, aur job `i` ki ek **urgency** `u[i]` hai: bada number zyada urgent hai.

Lab assistant Joshi sir ek niyam maante hain. Wo line ke aage wali job lete hain:

- agar **line me abhi intezaar kar rahi** kisi job ki urgency **strictly zyada** hai, to aage wali job line ke **peeche** chali jaati hai;
- warna wo use print karte hain, aur wo line se nikal jaati hai.

Har print ek **turn** hai: pehli print hui job turn `1` par print hoti hai, agli turn `2` par, aur aise hi aage. Job ko peeche bhejna turn nahi hai.

**Har job ke liye print karo ki wo kis turn par print hoti hai.**

Barabar urgency wali jobs ek doosre ko peeche nahi dhakelti. Function `printTurns(u)` likho (Python aur C me: `print_turns`). `10^5` jobs tak ho sakti hain, aur line ko job-dar-job ghumana lagbhag `5 · 10^9` moves le sakta hai, jo bahut slow hai.
