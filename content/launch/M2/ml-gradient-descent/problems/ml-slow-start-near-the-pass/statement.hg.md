Pahaadi pass ke sabse upar zameen samtal hoti hai. Kuch dishaon mein wo upar jaati hai aur kuch mein neeche. Wahan lagbhag theek beech mein rakhi gend bahut der tak mushkil se hilti hai, aur aisi jagah ke paas training aisi dikhti hai jaise khatam ho gayi ho.

Pass $w = 0$ par hai, aur uske paas zameen ye hai:

$$f(w) = \frac{1}{2} \sum_{i} h_i w_i^2$$

jahan curvature $h_i$ 0 se upar, 0 se neeche ya 0 ho sakti hai. Step size $s$ wala gradient descent start `w0` se $w \leftarrow w - s \nabla f(w)$ dohrata hai.

Pass ke chaaron taraf baad hai: chaal **bahar** hai jaise hi kam se kam ek axis $i$ par $|w_i| \ge R$ ho.

**`leaves_the_pass(h, w0, s, R)` likho.** `h` aur `w0` barabar length ke 1-D float arrays hain, `s` aur `R` floats. Do integers return karo:

- `steps`: sabse kam steps jinke baad chaal bahar hai. Ye `0` hai agar `w0` khud bahar ho, aur `-1` agar chaal kabhi bahar na nikle.
- `axis`: theek utne steps ke baad $|w_i| \ge R$ wali axis ka index, 0 se gina hua. Kai hon to sabse chhota index. Ye `-1` hai agar chaal kabhi bahar na nikle.

Steps ki ginti $10^{14}$ se upar ja sakti hai, isliye ek ek karke chalna mumkin nahi hai. Hisaab exact maano: chhoti si value raaste mein kabhi 0 nahi banti. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
