Do lists kitni jagah alag hain aur wo saari jagahon ka kitna share hai, nikaalo.

Tabla pattern `n` beats ka hai, har beat 0 se 9 tak ka code: `0` khaamoshi aur baaki codes strokes ke naam. Code sirf **naam** hai: stroke 9 stroke 1, ya kisi aur, se "bada" nahi, bas alag hai.

Beat **miss** hai jab usi jagah student ka code teacher ke code se alag ho, khaamoshi samet.

Alag jagahon ki ginti **Hamming distance** hai. Teacher ke liye $a$ aur student ke liye $b$:

$$H = \text{number of places } i \text{ with } a_i \ne b_i \qquad \text{share} = \frac{H}{n}$$

**`beats_missed(teacher, student)` likho.** Dono lambai `n` ke 1-D integer arrays hain.

**Missed beats ki ginti aur saare `n` beats me unka share, isi order me return karo.** Inputs ko mat badalna. Aas paas ka program cases padhta hai aur results print karta hai.
