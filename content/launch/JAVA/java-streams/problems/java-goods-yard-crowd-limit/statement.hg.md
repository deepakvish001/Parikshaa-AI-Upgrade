`static long[] firstCrowded(int[] d, long cap)` likho. Platform khaali shuru hota hai, phir `n` changes: change `d` mein `d` log aate hain, negative `d` matlab log jaate hain. Count zero se neeche nahi jaata: maujood se zyada jaayein to `0`.

Platform **crowded** tab jab count `cap` se **zyada** ho; guard pehle aise change par ruk jaata hai.

Do numbers do: us change ka number (pehla `1`), aur us tak (us samet) dekha sabse bada count. Kabhi crowded na ho to pehla number `-1` aur doosra poore din ka sabse bada count.
