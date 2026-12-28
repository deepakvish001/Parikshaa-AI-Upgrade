Ek tabla teacher pattern ko `n` beats mein likhta hai. Har beat par 0 se 9 tak ka ek code hai: `0` khamoshi hai, aur baaki har code ek stroke ka naam hai. Code sirf ek **naam** hai: stroke 9 stroke 1 se "bada" nahi, bas alag hai.

Student wahi `n` beats bajata hai. Beat tab **chooki** hai jab usi jagah student ka code teacher ke code jaisa nahi hai. Khamoshi mein bajana, ya stroke par chup rehna, ye bhi chook hai.

Barabar lambai ki do lists jitni jagahon par alag hain, us ginti ko **Hamming distance** kehte hain. Teacher ki list $a$ aur student ki list $b$ ho to:

$$H = \text{un jagahon } i \text{ ki ginti jahan } a_i \ne b_i \qquad \text{share} = \frac{H}{n}$$

Yahan $a_i$ aur $b_i$ beat $i$ ke do codes hain, aur share batata hai ki saari `n` beats ka kitna hissa chooka.

**`beats_missed(teacher, student)` likho.** Dono `n` lambai ke 1-D integer arrays hain. Chooki hui beats ki ginti aur saari `n` beats mein unka share, isi kram mein return karo. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
