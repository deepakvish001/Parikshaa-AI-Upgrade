Eid se pehle ka hafta hai, aur Hyderabad ke Laad Bazaar ke darzi, Master ji, ki table par `n` orders hain. Order `i` ko `t[i]` ghante silaai chahiye. Master ji ke paas ek hi silaai machine hai, to wo **ek baar me ek order** silte hain, hour 0 se, bina break ke, aur kabhi order aadha nahi chhodte.

Har customer jaldi me hai. Unhe khush rakhne ke liye Master ji ne har ek ko discount ka vaada kiya hai: customer `i` ko order taiyaar hone tak **har ghante** ke `w[i]` rupees kam lagte hain. Agar order `i` hour `C[i]` par poora hota hai, to us customer ka discount `w[i] × C[i]` rupees hai.

Master ji kram chun sakte hain jisme wo silte hain.

**Sabse kam sambhav total discount print karo, `w[0] × C[0] + w[1] × C[1] + ... + w[n - 1] × C[n - 1]`.**

Udaharan ke liye, `t = 1 10 100` aur `w = 1 100 2` ke saath, sabse accha plan pehle doosra order (10 ghante) silta hai, phir pehla order, phir teesra. Ye hour 10, 11 aur 111 par poore hote hain, aur total discount `100 × 10 + 1 × 11 + 2 × 111 = 1233` hai.

Function `leastFine(t, w)` likho, jo sabse kam total lautata hai. Python aur C me naam `least_fine` hai. `100000` tak orders ke saath saare kram aazmana namumkin hai, aur saare ruke orders scan karke agla sabse accha order chunna bhi bahut dheema hai.
