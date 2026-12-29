Binary tree ke har node ke liye usi level par uske daayen wala agla node dhoondo. Person `1` sabse upar hai. Har person ke zyada se zyada do assistant hain, ek **left** aur ek **right**.

Row 1 me person `1`, row 2 me uske assistants, row 3 me unke assistants, aur aise hi aage. Ek row me log chart ke kram me left se right hote hain: left assistant ke neeche wale sab, right assistant ke neeche walon se pehle aate hain.

**Har person ke liye batao ki usi row me uske turant daayen kaun hai.** Row ke aakhri person ke liye `0` likho.

Function `neighbours(n, left, right)` likho (Python aur C me bhi yahi naam) jo persons `1` se `n` ke liye ye number lautaye. Queue ke bina karne ki koshish karo: ek row me banaye links se agli row par chal sakte ho.
