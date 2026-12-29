k-means program theek karo: kuch maps par depot `nan` aata hai, kuch par do depots bilkul same jagah par aa jaate hain. **`run_rounds(stalls, depots, rounds)` theek karo.**

Ek round, isi kram mein:

1. Har stall squared distance se sabse paas wale depot ko jaata hai, depots **round ki shuruaat** wali jagah par (tie: sabse chhota depot index). Stall $i$ ki apne depot se squared distance $g_i$ hai.
2. Kam se kam ek stall wala har depot apne stalls ke mean par jaata hai.
3. **Bina** stall wala har depot, badhte index kram mein, sabse bade $g_i$ wale stall par jaata hai (tie: sabse chhota stall index). Ek round mein ek stall par ek hi depot, isliye agla aisa depot agla bada $g_i$ leta hai.

Step 3 mein $g_i$ step 1 wale hain, aur stall is round mein apne purane depot ke mean mein gina hi jaata hai.

`stalls` `(n, d)` shape ka float array hai, `depots` `(k, d)` ka. Unhe mat badalna. Saare rounds ke baad ke **depots**, shape `(k, d)`, **aur step 3 ke kul moves** ki ginti **return karo**. `1e-9` se kam farak wali dooriyan barabar; program ye pehle se karta hai.
