Theek `take` test records chuno taaki har class ka test pile mein lagbhag wahi hissa ho jo `n` records ki poori list mein hai.

$n_c$ records wali class $c$ ko milni chahiye

$$e_c = \frac{\text{take} \cdot n_c}{n}$$

jagahein. Jagahein do rounds mein di jaati hain:

1. Har class ko $e_c$ ka poora hissa milta hai.
2. Bachi jagahein ek-ek karke un classes ko jaati hain jinka $e_c$ ka fraction part sabse bada hai. Fraction barabar ho to **chhota class number** pehle.

Class ke andar **sabse chhoti keys** wale records test pile mein jaate hain. Keys barabar hon to chhota row number pehle. Rows 0 se gini jaati hain.

**`fair_test_rows(labels, keys, take)` likho.** `labels` (har record ki class) aur `keys` (har record ka random number) `n` lambai ke 1-D integer arrays hain. **Do 1-D integer arrays return karo:** har class ke test records ki ginti, classes badhte kram mein (0 bhi ho sakta hai), aur test pile ke row numbers badhte kram mein. Inputs mat badalna.
