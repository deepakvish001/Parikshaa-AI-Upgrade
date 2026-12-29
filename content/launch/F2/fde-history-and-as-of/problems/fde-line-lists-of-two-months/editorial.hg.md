## Samasya

**Do poori lists compare karo aur har fark ke liye ek row likho.**

## Samasya samjho

Billing company koi log nahi rakhti, isliye badlav unhi lines ki do tasveeron se padhna hai. Jo do dates ke beech hua aur wapas bhi ho gaya, wo nahi dikhega; ye Sunita ko bata do.

> **Note:** Badlavon ki list jaanchi ja sakti hai. November ki lines, plus added, minus removed, December ki lines ke barabar honi chahiye.

## Hal tak pahuncho

Sample 1 lo. L-101 dono lists mein hai, 799 aur 699 ke saath: price badla. L-103 sirf November mein hai: removed. L-105 sirf December mein hai: added. **Kyun ye example?** Isme dono taraf ek aisi line hai jo sirf usi taraf hai, aur use seedha inner join kabhi nahi dikhaata.

Price column mein ek jaal hai. Jo price type nahi hua wo NULL hai, aur NULL `<>` 499 true nahi hota. `IS NOT` wahan haan kehta hai, aur dono NULL hon to nahi. Pehle NULL ko 0 banana bhi galat hai: free line aur gayab price ek hi khabar nahi hain.

## Code likho

Same columns wale chaar `SELECT`, `UNION ALL` se jude hue. Jis line ka plan aur price dono naye hain wo unme se do mein aati hai, isliye uski do rows banti hain.

[[code-tabs]]

## Jaancho aur seekho

Ek taraf khaali list, dono badlav wali line, aur NULL, 0 aur number ke saare jode try karo. **Time complexity:** `N` lines ke liye `O(N log N)`, kyunki `line_no` key hai aur har khoj chhoti hai.
