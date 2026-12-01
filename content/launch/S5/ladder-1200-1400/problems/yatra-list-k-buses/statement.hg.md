Mahesh ji `n` yatriyon ke ek group ko Indore se Ujjain Mahakal darshan ke liye le ja rahe hain. Unki yatriyon ki list ek **slips ki chain** hai: har slip par ek yatri ka token number hai aur agli slip tak ek pin. Unke haath me sirf pehli slip, **head**, hai.

Unke paas `k` buses hain. Wo chain ko `k` **lagaataar** hisson me kaatna chahte hain, har bus ke liye ek hissa, kram se: bus 1 ko pehla hissa, bus 2 ko agla hissa, aur aage. Hisse jitna ho sake barabar hone chahiye:

- kinhi do buses ke size me **zyada se zyada 1** ka fark ho;
- bada hissa kabhi chhote ke baad na aaye: **pehli** buses ko extra yatri milte hain.

Agar buses yatriyon se zyada hain, to aakhir ki kuch buses **khaali** rehti hain.

**Har bus ke yatri print karo.**

Jaise, 3 buses me 7 yatri: 7 = 3 · 2 + 1, to sizes 3, 2, 2 hain.

Ek function `splitIntoBuses(head, k)` likho (Python aur C me `split_into_buses`) jo chain ko kaate aur hisson ke `k` heads lautaye. Chain par khud kaam karo: us par chalo aur links kaato.
