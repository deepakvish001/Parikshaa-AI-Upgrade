Gyan Jyoti School me har subah class 7 assembly ke liye do queues me khadi hoti hai, queue A aur queue B. Har queue me students pehle se height ke hisaab se khade hain, sabse chhota aage: koi bhi apne aage wale student se chhota nahi.

Aaj PT teacher, Rawat sir, march past ke liye ek hi line chahte hain, phir se sabse chhota aage. Wo ise aise banate hain:

- wo dono queues ke aage khade do students ko dekhte hain;
- jo chhota hai wo apni queue chhod kar nayi line ke end me lag jaata hai;
- agar dono ki **height barabar hai, to queue A ka student pehle jaata hai**;
- jab ek queue khaali ho jaaye, to doosri queue ke baaki students apne kram me aa jaate hain.

Har student ka ek label hai: queue ka letter aur us queue me uski jagah, 1 se gin kar. `A3` queue A ka teesra student hai.

**Nayi line ke labels aage se peeche tak print karo.**

Ek function `mergeQueues(a, b)` likho (Python aur C me: `merge_queues`) jo dono queues ki heights le aur labels kram me lautaye. Do pointers rakho, har queue ke aage ek. Kuch bhi dobara sort karne ki zaroorat nahi.

> **Note:** Tie ka niyam zaroori hai. Kyunki tie hamesha A jeetta hai, barabar height wale students apna purana kram rakhte hain: pehle A wale sab, phir B wale sab, aur har queue apne kram me. Jo merge barabar items ko unke purane kram me rakhe, use **stable** kehte hain.
