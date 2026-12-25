Wayanad ke paas ek dalchini farm me ek dryer hai. Har batch ko usme **theek `p` minute** chahiye. Dryer me ek waqt par ek hi batch aata hai, aur jo batch shuru ho gaya use poora hone se pehle nikaal nahi sakte.

Batches `n` hain. Batch `i` khet se minute `r_i` par aata hai, to usse pehle shuru nahi ho sakta. Khareedar ko wo minute `d_i` par sookha chahiye. Agar wo minute `e` par poora hota hai, to uska delay `e - d_i` hai, ya `0` agar `e`, `d_i` ke baad nahi hai.

Saare numbers subah hi pata hain. Batches kisi bhi kram me sukhaaye ja sakte hain, aur dryer khaali khada rah kar ruk bhi sakta hai, chahe batches ready hon.

**Shuru hone ke minute aise chuno ki saare batches ka sabse bada delay jitna ho sake chhota ho, aur ye delay batao.**

Function `leastDelay(p, r, d)` likho (Python aur C me: `least_delay`) jo ise lautaye.
