Exam gate ke cloakroom me `C` shelves hain. Har shelf par ek **token number** ke naam se ek bag rakha ja sakta hai. Class `Cloakroom` banao jo neeche ke commands kram se sambhaale.

Time `t` par `d` seconds ke liye rakhe bag ka **end time** `t + d` hai. Wo apne end time se **pehle** ke har time par maujood hai. End time par aur uske baad wo chala gaya aur uska shelf khaali hai.

- `PUT t token bag d`: bag number `bag` ko `token` ke naam se `d` seconds ke liye rakho.
  - Agar token abhi maujood hai, to uska bag badlo aur naya `d` do. `OK` print karo.
  - Warna agar saare `C` shelves bhare hain, to pehle **sabse jaldi end time** wala bag bahar nikaalo. Agar kai bags ka wahi end time hai, to wo nikaalo jo **sabse pehle use hua tha** (sabse purana use). Time `t` dobara aa sakta hai: agar do bags aakhri baar ek hi time par use hue, to jiska command pehle aaya wo zyada purana use hua. Naya bag rakho aur `OUT x` print karo, jahan `x` nikala gaya token hai.
  - Warna bag rakho aur `OK` print karo.
- `GET t token`: agar token maujood hai, to uska bag number print karo. Ye dekhna uska **time dobara shuru** karta hai: end time `t + d` ho jaata hai, uske apne `d` se. Maujood nahi to `NONE` print karo.
- `TAKE t token`: agar token maujood hai, to use hata do aur uska bag number print karo. Warna `NONE` print karo.
- `COUNT t`: maujood bags ki ginti print karo.

Bag tab **use** hota hai jab `PUT` use rakhe ya badle, aur jab `GET` use paaye.

**Har command ke liye ek line print karo.**
