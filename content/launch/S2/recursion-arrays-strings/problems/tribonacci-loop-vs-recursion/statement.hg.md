Ek gaon me Diwali ke hafte ek kahani failti hai. Har din, jisne bhi pichhle teen dino me se kisi din kahani suni, wo use ek naye insaan ko sunata hai. Gaon ke mukhiya, Ramesh ji, naye sunne waalon ki ginti apni diary me `T(0), T(1), T(2), ...` ki tarah likhte hain:

- `T(0) = 0`, `T(1) = 1`, `T(2) = 1`.
- `n ≥ 3` ke liye `T(n) = T(n - 1) + T(n - 2) + T(n - 3)`.

To diary me likha hai `0, 1, 1, 2, 4, 7, 13, 24, ...`. Ye **Tribonacci numbers** hain.

Tumhe `t` sawaal milte hain. Har `n` ke liye **`T(n)` modulo `1000000007` print karo**.

Numbers bahut tezi se badhte hain: `T(74)` pehle hi 64-bit integer ke liye bahut bada hai. Isliye har jod ke baad `% 1000000007` lo.

`n` `100000` jitna bada ho sakta hai. Definition se seedhi recursion lagbhag `1.84^n` calls karti hai aur `n = 40` ke liye bhi bahut dheemi hai. Function ko aise **loop** se likho jo sirf aakhri teen values rakhe:

- `tribMod(n)` `T(n) % 1000000007` lautata hai.
