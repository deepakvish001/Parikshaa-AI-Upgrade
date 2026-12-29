Aisi class likho jo har second tay kare ki server ko kaunsi calls jaayein, taaki dobara calls se wo doob na jaaye.

**Customer ne kya dekha.** "11:02 par proof server ek minute ke liye atka. 11:03 par wo theek tha. Par hamein ek baje tak koi proof nahi mila, jab maine saare counters band kiye." Server ke log mein har card ke liye 31 calls hain, kyunki hamara program har second phir call karta hai. Server ek second mein `room` calls poori kar sakta hai; zyada aa jaayein to time par ek bhi poori nahi hoti.

Isliye dobara calls ka **paisa ek batue se jaayega, aur use sirf wo calls bharti hain jinka jawab aaya**.

**Class `ProofDesk(price, full, tries)` likho.** Shuru mein batue mein `full` sikke hain. Program har second ek baar `turn(new, answered, failed)` bulata hai. `new` is second mein aaye cards ki list hai; `answered` aur `failed` tumhari pichhle second ki calls ke cards hain.

In kadmon ke baad **un cards ki list return karo** jinke liye abhi server ko call karna hai:

1. `answered` ka har card batue mein ek sikka daalta hai, par usme `full` se zyada kabhi nahi hote.
2. `failed` ke jis card ke liye `tries` calls ho chuki hain use chhod diya jaata hai: use list `self.given_up` mein append karo. Baaki ruki line ke ant mein lagte hain, `failed` ke kram mein.
3. `new` ke saare cards jaate hain, apne kram mein. Pehli call muft hai.
4. Phir ruki line ke aage se cards jaate hain, har ek `price` sikkon mein, jab tak batua de sake.
5. Agar kadam 3 aur 4 se kuch bhi nahi gaya aur koi ruka hai, to **line ka pehla card muft mein jaata hai**.

Class ke aas paas ka program server aur ghadi banta hai.
