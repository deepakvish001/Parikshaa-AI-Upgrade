Kota ke ek hostel mein har student ka ek record hai, aur har record ki ek **class** hai: ek poora number jo batata hai ki rehna kaise khatam hua. Kuch classes kam milti hain. Agar test pile saare records se ek saath nikaali jaaye, to kam milne wali class usme chhoot sakti hai. Isliye warden chahte hain ki test pile mein har class ka hissa poori list jaisa ho, jitna poore records se ho sake.

Kul `n` records hain aur test pile mein theek `take` records jaate hain. Jis class $c$ ke $n_c$ records hain, use itni jagah milni chahiye:

$$e_c = \frac{\text{take} \cdot n_c}{n}$$

Ye aksar poora number nahi hota, isliye jagah do round mein di jaati hai:

1. Har class ko $e_c$ ka poora hissa milta hai.
2. Bachi hui jagah un classes ko ek ek milti hai jinke $e_c$ ka fraction hissa sabse bada hai. Fraction barabar ho to **chhota class number** pehle.

Class ke andar **sabse chhoti keys** wale records test pile mein jaate hain. Har record ki ek random `key` hai. Keys barabar ho to chhota row number pehle. Rows ki ginti 0 se shuru hoti hai.

**`fair_test_rows(labels, keys, take)` likho.** `labels` aur `keys` lambai `n` ke 1-D integer arrays hain. Do 1-D integer arrays return karo: har class ke test records ki ginti, classes badhte kram mein (0 bhi ho sakta hai), aur test pile ke row numbers badhte kram mein. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
