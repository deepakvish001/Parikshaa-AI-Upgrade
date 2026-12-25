Film set par ek crew chart hai. Ye ek binary tree hai: person `1` sabse upar director hai, aur har person ke zyada se zyada do assistant hain, ek **left** aur ek **right**.

Group photo ke liye row 1 me director hai, row 2 me director ke assistants, row 3 me unke assistants, aur aise hi aage. Ek row me log chart ke kram me left se right khade hote hain: left assistant ke neeche wale sab, right assistant ke neeche walon se pehle aate hain.

**Har person ke liye batao ki usi row me uske turant daayen kaun khada hai.** Row ke aakhri person ke liye `0` likho.

Function `neighbours(n, left, right)` likho (Python aur C me bhi yahi naam) jo persons `1` se `n` ke liye ye number lautaye. Queue ke bina karne ki koshish karo: ek row me banaye links se agli row par chal sakte ho.
