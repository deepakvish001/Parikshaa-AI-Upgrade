"Kya tum ise O(1) extra space me kar sakte ho?" ek aam follow-up hai. Achha jawab sirf trick nahi, uski keemat bhi batata hai:

1. **Extra kya ginta hai.** Input array extra nahi hai, aur output aam taur par nahi. Kuch variables O(1) hain. Pakka na ho, to poochho.
2. **Tum kya chhodte ho.** Cyclic sort aur marking **input me likhte hain**. Use 1 aur pass se wapas theek karo, ya copy par kaam karo, jo phir se O(n) hai. Floyd aur majority vote sirf padhte hain.
3. **Input kaisa hona chahiye.** Index as hash ko ek tay range ki values chahiye, jaise 1 se n. Sign marking ko positive values chahiye. Offset marking ko lagbhag n · n ki jagah chahiye. Majority vote ko verify pass chahiye, ya ye vaada ki majority hai.
4. **Time me kya keemat.** Ab bhi O(n), par aksar 2 passes aur hash set se bada constant.

Ek model jawab: "Hash set se O(n) time aur O(n) space milta hai. Values 1 se n hain, to main array ko hi uska hash bana sakta hoon: O(n) time aur O(1) extra space. Ye input badalta hai, to main ant me use wapas theek kar doonga, ya likhna mana ho to pehle copy kar loonga."

Judges ke baare me: jab tak tumhari extra O(n) memory limit me fit hai, judge use nahi dekh sakta, limit aksar 256 MB hoti hai. To contests me counting array lo, jab tak memory tight na ho, jaise 16 MB limit ke neeche `int` ki 3 · 10^6 values (12 MB). Interviews me trade-off ki baat hi asli point hai.

> **Note:** Recursive hal ke liye uska call stack gine bina kabhi O(1) space ka daava mat karo.
