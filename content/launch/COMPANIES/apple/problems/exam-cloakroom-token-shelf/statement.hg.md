Class `Cloakroom` banao: expire hone wale bags ka store, `C` shelves ke saath. Har shelf par ek **token number** ke naam se ek bag.

Time `t` par `d` seconds ke liye rakhe bag ka **end time** `t + d` hai. Wo end time se **pehle** ke har time par maujood hai. End time par aur baad me wo gaya aur shelf khaali hai.

- `PUT t token bag d`: bag number `bag` ko `token` ke naam se `d` seconds ke liye rakho.
  - Token abhi maujood hai to uska bag badlo aur naya `d` do. `OK` print karo.
  - Warna agar saare `C` shelves bhare hain, to pehle **sabse jaldi end time** wala bag nikaalo. Kai bags ka wahi end time ho to wo nikaalo jo **sabse pehle use hua tha**. Time `t` dobara aa sakta hai: do bags aakhri baar ek hi time par use hue hon to jiska command pehle aaya wo zyada purana use hua. Naya bag rakho aur `OUT x` print karo, jahan `x` nikala gaya token hai.
  - Warna bag rakho aur `OK` print karo.
- `GET t token`: token maujood hai to bag number print karo. Isse uska **time dobara shuru** hota hai: end time `t + d`, uske apne `d` se. Maujood nahi to `NONE`.
- `TAKE t token`: token maujood hai to use hata kar bag number print karo. Warna `NONE`.
- `COUNT t`: maujood bags ki ginti print karo.

Bag tab **use** hota hai jab `PUT` use rakhe ya badle, aur jab `GET` use paaye.

**Har command ke liye ek line print karo.**
