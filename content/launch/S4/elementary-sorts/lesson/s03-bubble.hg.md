**Idea.** List par chalo aur padosiyon ke har pair ko compare karo. Agar baaya bada hai, to dono swap karo. 1 pass ke baad sabse bada item aakhri place tak "bubble" ho jaata hai: jab bhi use chhota padosi mila, wo 1 kadam daayen gaya. Pass 2 ke baad 2 sabse bade ant me hain, aur aise hi. To pass i (0 se) ko sirf places 0 se n - 1 - i dekhne hain.

**Haath se.** `7 3 9 2 6` sort karo:

| pass | kiye gaye swaps | baad ki list |
|---|---|---|
| 1 | 7↔3, 9↔2, 9↔6 | 3 7 2 6 9 |
| 2 | 7↔2, 7↔6 | 3 2 6 7 9 |
| 3 | 3↔2 | 2 3 6 7 9 |
| 4 | koi nahi | 2 3 6 7 9 |

Comparisons 4 + 3 + 2 + 1 = 10 hain, aur 6 swaps hain.

**Early stop.** Agar poora pass ek bhi swap nahi karta, to har padosi pair order me hai, matlab list sorted hai aur tum ruk sakte ho. Ek flag `swapped` rakho, har pass ki shuruaat me use false karo, aur agar wo false hi rahe to break karo. Sorted list par ab bubble sort n - 1 comparisons ke saath 1 pass karta hai: O(n). Flag ke bina wo hamesha poore n(n - 1)/2 karta hai.

**Swaps hi inversions hain.** **Inversion** aise places i < j ka pair hai jinme a[i] > a[j]. `7 3 9 2 6` me 6 hain: (7,3), (7,2), (7,6), (3,2), (9,2), (9,6). Galat order wale 2 padosiyon ko swap karna theek 1 inversion theek karta hai aur koi naya nahi banata. To bubble sort **theek utne swaps karta hai jitne inversions hain**, aur sabse zyada n(n - 1)/2, ulte order wali list ke liye.

**Rabbits aur turtles.** Aage ke paas ka bada item 1 pass me ant tak chala jaata hai: rabbit. Ant ke paas ka chhota item har pass me sirf 1 kadam baayen jaata hai: turtle. To `2 3 4 5 6 1`, jo lagbhag sorted dikhta hai, ko poore 5 passes chahiye. Early stop tabhi madad karta hai jab aakhri gadbad jaldi khatam ho jaaye.

**Hal kiya udaharan 2.** Howrah ke ek yard me coaches khade hain, aur shunting engine sirf 2 padosiyon ko swap kar sakta hai. Program 6 coaches ki 3 lines par early stop wala bubble sort chalata hai: sorted, ek rabbit `6 1 2 3 4 5` aur ek turtle `2 3 4 5 6 1`. Wo har pass ke baad list print karta hai, phir passes, comparisons aur swaps. Sorted line 1 pass aur 5 comparisons leti hai. Rabbit 2 passes leta hai. Turtle 5 passes aur 15 comparisons leta hai, worst case jitne, jabki usme sirf 5 inversions hain.
