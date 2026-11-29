Hostel ki paani ki tanki me subah 6 baje `n` litre paani hai. Har ghante hostel `k` litre use karta hai. Caretaker Ramesh bhaiya har ghante ki shuruaat me reading likhte hain, **jab tak kuch paani bacha ho**: `n`, phir `n − k`, phir `n − 2k`, aur aise hi aage. Jab reading `0` ya usse kam hogi, tanki khaali hai aur wo likhna band kar dete hain.

Tumhe `t` din milte hain. Har din ke liye `n` aur `k` milte hain. **Ramesh bhaiya jo readings likhte hain, unhe ek line me, single space se alag karke print karo.**

Ise ek recursive function `countDown(n, k)` se likho (Python aur C me: `count_down`):

- base case `n ≤ 0` hai: tanki khaali hai, to kuch nahi likha jaata;
- warna `n` likho, phir baaki ke liye `countDown(n − k, k)` bulao.

Tanki theek `0` par khatam ho sakti hai, ya aakhri ghataav `0` ke neeche kood sakta hai. Dono me `0` aur negative numbers kabhi nahi likhe jaate.
