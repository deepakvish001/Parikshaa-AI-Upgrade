Ramesh Lucknow me ek kirana dukaan chalata hai aur ek din ka **ledger** rakhta hai. Har entry ek line hai:

- `+ amount item` matlab paisa **aaya**, jaise `+ 2000 sales` ya `+ 500 udhaar` jab koi grahak udhaar chukata hai;
- `- amount item` matlab paisa **gaya**, jaise `- 1200 rice` jab wo chawal wale supplier ko paise deta hai.

Amounts poore rupaye hain aur bahut bade ho sakte hain, kyunki ledger poori gali ke wholesale orders bhi likhta hai.

Din `0` balance se shuru hota hai. **Din ke ant ka balance print karo, aur sabse bade ek kharche ka item.**

Agar aaya paisa gaye paise se kam hai, to balance negative ho sakta hai. Agar do kharchon ka amount barabar aur sabse bada ho, to **pehle** wale ka item print karo. Agar ek bhi `-` entry nahi hai, to item ki jagah `NONE` print karo.

Starter code sirf dhaancha deta hai. Padhna, hal karna aur print karna tum likhte ho.
