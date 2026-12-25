Ek railway platform subah khaali hota hai. Phir `n` changes ek ek karke hote hain. Change `d` se `d` log badhte hain; negative `d` matlab log jaate hain. Count kabhi zero se neeche nahi ja sakta: agar jitne log hain usse zyada jaane wale hon, to count `0` ho jaata hai.

Platform **crowded** tab hai jab count `cap` se **zyada** ho. Guard us pehle change par dekhna band kar deta hai jiske baad platform crowded ho.

**Method `firstCrowded` likho.** `static long[] firstCrowded(int[] d, long cap)` do numbers return karta hai: us change ka number (pehla change `1` hai), aur wahan tak (use milakar) dekha gaya sabse bada count. Agar platform kabhi crowded na ho, to pehla number `-1` hai aur doosra poore din ka sabse bada count.
