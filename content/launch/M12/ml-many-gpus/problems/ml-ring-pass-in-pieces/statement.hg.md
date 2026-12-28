`k` sheds ek ring mein khade hain. Ek belt shed `i` se shed `i + 1` tak chalti hai, aur aakhri shed se wapas shed 0 tak. Har shed ke paas `n` numbers ki ek line hai, uska **buffer**. Ant mein har shed ke paas saare buffers ka sum hona chahiye, jagah ke hisaab se, par koi shed apna poora buffer ek saath kabhi nahi bhejta.

`n` jagah kram se `k` tukdon mein kati hain: tukda 0 pehli `sizes[0]` jagah hai, tukda 1 agli `sizes[1]`, aur aise hi aage. Kaatna har shed mein ek jaisa hai. Tukdon ka size alag ho sakta hai, aur koi tukda khaali bhi ho sakta hai.

Kaam rounds mein hota hai. Ek round mein **har shed apne buffer ka ek tukda agle shed ko bhejta hai, sab ek hi pal mein**. Jo bheja jaata hai wo round ki shuruaat ka content hai. Bhejne wale ke paas apni copy rehti hai.

- **Kya bhejna hai.** Pehle round mein shed `i` tukda `i` bhejta hai. Baad ke har round mein shed wahi tukda bhejta hai jo use pichhle round mein mila tha, jaisa wo ab uske buffer mein hai.
- **Uska kya karna hai.** Pehle `k - 1` rounds mein aane wale numbers lene wale ki unhi jagahon mein **jod** diye jaate hain. Uske baad ke `k - 1` rounds mein wo wahan jo tha use **badal** dete hain.

`2(k - 1)` rounds ke baad sab pura ho jaata hai. Run `s` rounds ke baad rok diya gaya, aur tum jaanna chahte ho ki us pal sheds ke paas kya hai.

**`ring_state(buffers, sizes, s)` likho.** `buffers` `(k, n)` shape ka float array hai, har shed ki ek line. `s` rounds ke baad usi shape ka array return karo, aur `k` length ka ek integer array: shed `i` se **nikalne wali** belt ab tak kitne numbers le ja chuki hai. `buffers` ko mat badalna.
