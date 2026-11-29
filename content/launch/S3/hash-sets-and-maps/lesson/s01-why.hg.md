Kai problems ek hi chhota sawaal baar-baar poochhte hain: "kya maine ise pehle dekha hai?", "kitni baar?", "ye kahan tha?". Saada array tez jawab tabhi deta hai jab keys chhote numbers hon, maan lo 0 se 10^6. Words, 10^9 tak ke numbers ya "AB-1234" jaisi IDs ke liye tumhe **hash table** chahiye: C++ me `unordered_set` aur `unordered_map`, Java me `HashSet` aur `HashMap`.

Hash table insert, find aur erase average me O(1) time me karta hai, key chahe jaisi ho. Isse kai O(n²) "har jodi check karo" loops O(n) me 1 pass ban jaate hain: votes ginna, pehla repeat hua roll number, two sum, words ko group karna.

Ye chapter dabba kholta hai: key bucket kaise banti hai, jab 2 keys ek hi bucket chahti hain to kya hota hai, aur table badhana phir bhi sasta kyun hai. Phir roz ke patterns, C++ aur Java ke calls unke jaalon ke saath, aur kab sorted container behtar hai. Shuru me hi 1 chetavani: O(1) **average** hai. Worst case har operation par O(n) hai.
