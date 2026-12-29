Grid path se zyada se zyada kitna sum jama ho sakta hai, aur kitne paths theek utna sum dete hain, ye nikaalo.

Grid me `n` rows hain aur har row me `m` stalls. Har stall tay ginti ki free mithaiyan deta hai, aur kuch stalls kuch nahi dete. Tum upar-baayein stall se andar aate ho aur neeche-daayein stall se bahar jaate ho, sirf **right** ya **down**. Path ke har stall ki mithai lete ho, pehle aur aakhri ki bhi.

Do paths alag hain agar unke stalls ka set alag hai.

**Do number return karo: mithai ka sabse bada total, aur us total wale alag paths ki ginti.** Ginti bahut badi ho sakti hai, isliye use modulo `1000000007` do.

Function `bestWalks(sweets)` likho (Python aur C me: `best_walks`) jo dono number lautaye.
